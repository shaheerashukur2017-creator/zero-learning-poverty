**Zero Learning Poverty**

Aethermind 2026 National Innovation Challenge, Round 1 submission. Category: Education (Edtech). SDG target 4.1, indicator 4.1.1.

**What problem we are working on**

In Bangladesh, most children now go to school, but going to school does not tell us whether they are actually learning. A child can attend class every day and still not be able to read a simple sentence. In most cases, teachers, parents and the school find this out only at exam time, and by then the child may already be one or two years behind. Many parents are working and do not have the time to check what their child is learning, and many parents do not have enough education themselves to judge it.

**What the app does**

Zero Learning Poverty is a short voice check for children from Grade 1 to Grade 5, in both Bangla and English. It has three kinds of users, and each of them signs in through their own school.

Students choose their class and section, then sign in by tapping two secret pictures, since young children cannot type passwords. The practice section follows the NCTB primary curriculum, so each class sees its own subjects: Bangla, English (English for Today), Mathematics, Elementary Science or the Class 1 and 2 science and society subject, Bangladesh and Global Studies, Religion and Moral Education (the child picks the one for their faith), Physical and Mental Health Education, and Arts and Crafts. Every subject has a four week plan with one topic a week. A week opens once the one before it is finished, and the score for each week shows up for the child, the parent and the class teacher. English and Bangla also have small games: listening to a word and finding its picture, and building a sentence in the right order.

The weekly check has three separate parts, so Bangla and English are never mixed together. The Bangla speaking check and the English speaking check each have 5 items of their own, tested in three different ways: reading a sentence aloud, naming a picture, and listening to a short story and answering a question about it, all in that one language. The maths check is separate again, with 5 fresh calculation problems for the child's class (adding, taking away, multiplication, division, fractions or percentages depending on the class), picked and marked automatically because there is a single right answer, unlike reading aloud.

Parents get a report in green, yellow and red, a list of the exact mistakes their child made, and a short summary that is read aloud in Bangla or English, so that a parent who cannot read the report can still understand it. They also get a five minute activity to do with their child at home. One page shows each lesson the teacher taught next to how the child and the whole class did in it, so the parent can see whether the child is being taught properly. Another page lists the parent's duties and the teacher's notices.

Teachers do not type any marks. They see the results of the whole class, get an alert when several students are falling behind in the same skill, and can filter students by Bangla version and English version. They can also log the lessons they taught, send notices to parents and upload the class list.

Head teachers see the whole school. The first page shows SDG indicator 4.1.1, the share of children who reach at least a minimum level in reading and in maths, for Grade 3 (4.1.1(a)) and Grade 5, the end of primary (4.1.1(b)). In this prototype a child counts as reaching the minimum in reading when both Bangla reading and Bangla understanding are 60% or more in the weekly check, and in maths when the average weekly maths practice score is 60% or more. We will check this rule against the national and UNESCO levels during the pilot. The code is in `lib/sdg.js`. The head teacher also sees every class side by side, how many parents got the report by app or by SMS, and the school's plan and price.

Parents without a smartphone get the same weekly report by SMS, and the parent screen shows an example. Parents also see the optional Tk 49 home practice pack; the weekly report stays free.

**Trying the demo**

Every sign-in screen is filled in with sample details, so judges can press Sign in straight away. All numbers in the app are sample data.

We track Bangla and English separately for Bangla version and English version students, because from our own experience as students, the two groups have different weaknesses. Bangla version students usually struggle to speak English, and English version students often struggle with Bangla. We plan to test this properly in our pilot.

**Where the project stands now**

Following section 5.3 of the rulebook, this repository only has the frontend at this stage, with sample data. There is no backend, database or AI code yet. These will be built between 11 and 20 December 2026.

The microphone already works. The app asks for permission only when the child taps the microphone, and then checks whether the child actually spoke, for how long, and how fast they read. It also keeps a short recording on the device so the adult can play it back. Nothing is uploaded or sent anywhere.

Recognising the exact words the child said is not built yet. For now, the child does not mark their own reading or speaking, because a child could simply press a button and say it was correct. Instead, each recording is sent straight to a "Review recordings" screen for the teacher, and a "Check recordings" screen for the parent, where the adult listens, plays the recording back if needed, and taps any word the child read wrong or skipped, or marks whether a picture was named correctly. This is also how early grade reading tests are usually marked by hand. In the build phase, speech recognition will mark the words automatically, using the word comparison in `lib/align.js`, and the adult check will stay as a backup.

**Built with**

Next.js 16 and React 19, exported as a static site and hosted on Vercel. The app also uses two features that come with the browser: the Web Audio API to measure how loud the microphone input is, and the Web Speech API (`speechSynthesis`) to read text aloud.

**Running it on your own computer**

```bash
npm install
npm run dev
```

Then open http://localhost:3000 in the browser.

**How the code is organised**

The main screen flow is in `app/page.js`, which takes the user from choosing the school, to choosing their role, to signing in and then to their own section. The screens are in the `components` folder, and the student check is in `components/LearningCheck.js`. The `lib` folder has the helper code: `align.js` checks the words, `useMicListener.js` handles the microphone, `speech.js` reads text aloud, `curriculum.js` holds the subjects for each class and the weekly practice questions, `progress.js` keeps each child's weekly results on the device, and `data.js` holds the tasks, activities and sample data.

**What we will build next**

During the build phase, from 11 to 20 December 2026, we will add speech recognition for Bangla and English, and scoring based on accuracy, reading speed and clarity compared with the child's grade level. We will also add tracking for each child so the app can warn early when a child starts falling behind, parent summaries and home activities written by AI, and real accounts with a database for schools, classes, students and parents.

**Use of AI and other tools**

As required by section 7.2 of the rulebook, we state that Claude, an AI assistant made by Anthropic, was used to help write the code and documentation in this repository, and our team reviewed and edited what it produced. The fonts are Noto Sans Bengali and Nunito from Google Fonts. The only browser features used are the Web Audio API, which only measures loudness, MediaRecorder, which keeps the playback recording on the device, and `speechSynthesis` for reading aloud. No speech recognition, AI model or outside API is used at this stage, and there are no AI generated images or videos.

**Team**

Team name: Zero Learning Poverty. Members: Shaheera Binte Shukur and Moriam Meherin Amira.

**Licence**

This project is under the MIT licence. The full text is in the LICENSE file.
