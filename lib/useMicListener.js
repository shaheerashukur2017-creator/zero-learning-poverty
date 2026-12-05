'use client';
import { useCallback, useEffect, useRef, useState } from 'react';

// Listens to the microphone and measures loudness to tell whether the child spoke
// and for how long. It also keeps a short recording on this device so a teacher or
// parent can play it back while marking. Nothing is uploaded or sent anywhere.
export function useMicListener() {
  const [listening, setListening] = useState(false);
  const [levelPct, setLevelPct] = useState(0);
  const [loud, setLoud] = useState(false);
  const r = useRef({});

  const cleanup = useCallback(() => {
    const st = r.current;
    if (st.raf) cancelAnimationFrame(st.raf);
    if (st.stream) st.stream.getTracks().forEach((t) => t.stop());
    if (st.ctx && st.ctx.state !== 'closed') st.ctx.close();
    r.current = {};
    setListening(false);
    setLevelPct(0);
    setLoud(false);
  }, []);

  const finish = useCallback(() => {
    const st = r.current;
    if (!st.stream) return;
    const voicedMs = st.voiced * 16.7;
    const spoke = !!st.first && voicedMs > 250;
    const seconds = spoke ? Math.max(0.4, (st.last - st.first) / 1000) : 0;
    const done = st.onDone;
    const rec = st.rec;
    const chunks = st.chunks || [];
    if (rec && rec.state !== 'inactive') {
      rec.onstop = () => {
        const audioUrl = spoke && chunks.length ? URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' })) : null;
        if (done) done({ spoke, seconds, audioUrl });
      };
      rec.stop();
      cleanup();
    } else {
      cleanup();
      if (done) done({ spoke, seconds, audioUrl: null });
    }
  }, [cleanup]);

  const start = useCallback(async (onDone, onError) => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      onError && onError('unsupported');
      return;
    }
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
    } catch (e) {
      onError && onError(e && e.name === 'NotFoundError' ? 'nomic' : 'blocked');
      return;
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    const ctx = new Ctx();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    ctx.createMediaStreamSource(stream).connect(analyser);
    const buf = new Float32Array(analyser.fftSize);
    let rec = null;
    const chunks = [];
    try {
      rec = new MediaRecorder(stream);
      rec.ondataavailable = (e) => { if (e.data && e.data.size) chunks.push(e.data); };
      rec.start();
    } catch {
      rec = null;
    }
    r.current = { stream, ctx, analyser, buf, t0: performance.now(), noise: 0, nN: 0, first: null, last: null, voiced: 0, onDone, rec, chunks };
    setListening(true);

    const loop = () => {
      const st = r.current;
      if (!st.analyser) return;
      st.analyser.getFloatTimeDomainData(st.buf);
      let sum = 0;
      for (let k = 0; k < st.buf.length; k++) sum += st.buf[k] * st.buf[k];
      const rms = Math.sqrt(sum / st.buf.length);
      const now = performance.now();
      const elapsed = now - st.t0;
      // First 0.3 s: learn the room's background noise.
      if (elapsed < 300) { st.noise += rms; st.nN++; }
      const threshold = Math.max(0.02, (st.nN ? st.noise / st.nN : 0) * 3);
      const isLoud = elapsed >= 300 && rms > threshold;
      if (isLoud) { if (!st.first) st.first = now; st.last = now; st.voiced++; }
      setLevelPct(Math.min(100, (rms / 0.15) * 100));
      setLoud(isLoud);
      // Stop after 1.6 s of silence following speech, after 6 s of no speech, or after 10 s.
      if (elapsed > 10000 || (st.first && now - st.last > 1600 && elapsed > 1500) || (!st.first && elapsed > 6000)) {
        finish();
        return;
      }
      st.raf = requestAnimationFrame(loop);
    };
    loop();
  }, [finish]);

  useEffect(() => cleanup, [cleanup]);

  return { listening, levelPct, loud, start, stop: finish, cancel: cleanup };
}

export async function requestMicPermission() {
  if (!window.isSecureContext || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return 'unsupported';
  try {
    const st = await navigator.mediaDevices.getUserMedia({ audio: true });
    st.getTracks().forEach((t) => t.stop());
    return 'granted';
  } catch (e) {
    return e && e.name === 'NotFoundError' ? 'nomic' : 'blocked';
  }
}

export async function micAlreadyAllowed() {
  try {
    const r = await navigator.permissions.query({ name: 'microphone' });
    return r.state === 'granted';
  } catch {
    return false;
  }
}
