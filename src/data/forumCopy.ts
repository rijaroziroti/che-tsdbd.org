import type { ForumPost } from './forum';

type ForumCopy = Partial<Pick<ForumPost, 'title' | 'excerpt' | 'body' | 'sourceTitle'>> & {
  replies: string[];
};

/** Community-style thread copy with varied voices and practical details. */
export const forumCopy: Record<string, ForumCopy> = {
  'admin-official': {
    title: 'Do custom match settings carry into public Trials?',
    excerpt: 'I changed a few things in a custom match and want to know what sticks.',
    body: [
      'I have been testing my HUD and controls in customs. Do those settings carry over to public Trials, or is there a separate profile I should check?',
      'I would rather find out in a custom lobby than realize halfway through a match that one of my keybinds changed.',
    ],
    replies: [
      'Your normal settings should carry over. I still double-check them after an update.',
      'I keep a second profile saved, just in case I mess with something before a match.',
    ],
  },
  'practice-console': {
    title: 'How do you get your controls feeling right?',
    excerpt: 'Trying to settle on camera and keybind settings without changing everything at once.',
    body: [
      'I keep tweaking my camera and then forget what the old setting felt like. Is there a good way to compare without changing five things at once?',
      'At the moment I am saving a profile, changing one control, and running the same short test. Slow, but at least I can tell what changed.',
    ],
    replies: [
      'Saving the old profile is the move. I always think I will remember the number and never do.',
      'One setting per session helped me. Otherwise I could not tell which change made it worse.',
    ],
  },
  'aim-drill-safe': {
    title: 'Any low-pressure way to practise a killer power?',
    excerpt: 'Looking for a repeatable test before bringing a new sensitivity into a Trial.',
    body: [
      'I am trying to get more consistent with ranged killer powers. A full public match gets hectic fast, so I want a simple way to practise the timing first.',
      'Thinking a custom lobby with one target and the same distance each time. If you have a better routine, I am all ears.',
    ],
    replies: [
      'That is basically what I did with Huntress. Same spot, same distance, then move the target around.',
      'Start slower than you think. I kept rushing the throw and blaming sensitivity for it.',
    ],
  },
  'after-patch': {
    title: 'Dead by Daylight updated. What do you check first?',
    excerpt: 'My usual settings feel different after the patch; what is your quick check?',
    body: [
      'I let the game finish updating and launch it normally before touching anything else. Then I check my controls and see whether the product status has changed.',
      'If you get an error, grab the full message and build number. A screenshot with half the text cut off is not much help to support.',
    ],
    replies: [
      'I check the status page before opening the loader now. Saves me the guesswork.',
      'My camera felt different after the last update too. Turned out one setting had reset.',
    ],
  },
  'aim-modules': {
    title: 'Which plan has the aim options?',
    excerpt: 'The feature list changes, so I am checking the current plan before ordering.',
    body: [
      'The comparison table is probably the safest place to check. I found an older post that listed a different set of features.',
      'If the table is unclear, ask support to confirm what is included today. I would rather get the answer before checkout than guess from a thread.',
    ],
    sourceTitle: 'Dead by Daylight features: ESP, aim, and settings',
    replies: [
      'I asked support and they pointed me to the current list. That cleared it up.',
      'Same here. Old guides can hang around for ages after a product changes.',
    ],
  },
  'aim-drill-host': {
    title: 'How does your group practise a map route?',
    excerpt: 'We keep changing plans mid-match. Looking for a route drill that is easy to repeat.',
    body: [
      'Our group is trying to make cleaner callouts around generators and the exit gates. We usually change the route after one bad match, which probably is not helping.',
      'Do you stick with one path for a few runs, or split up and compare what worked afterward?',
    ],
    replies: [
      'We picked one person to call the route and stopped all talking over each other. That helped more than I expected.',
      'Run it a couple times before changing it. One messy match does not tell you much.',
    ],
  },
  'esp-include': {
    title: 'What do you keep on your overlay?',
    excerpt: 'My screen gets busy fast. Curious which markers people actually leave enabled.',
    body: [
      'I had every label turned on and it was just noise. What do you keep visible during a Trial, and what do you hide until you need it?',
      'I am trying to leave enough room to read the game normally instead of staring at the overlay the whole time.',
    ],
    sourceTitle: 'Dead by Daylight player tracking and map awareness',
    replies: [
      'I only keep the nearby markers. The rest can wait until I am looking for it.',
      'Turned off two layers and it was instantly easier to see what was happening.',
    ],
  },
  'esp-setup': {
    title: 'What is a decent first ESP setup?',
    excerpt: 'New to the overlay and trying not to cover the whole screen with labels.',
    body: [
      'I started with the nearby survivor and killer markers, then switched off the extra labels. That is already enough for me to learn the layout.',
      'Any settings you would change right away, or is it better to play a few Trials first and see what you miss?',
    ],
    sourceTitle: 'Dead by Daylight player tracking and map awareness',
    replies: [
      'I left the defaults alone for a few matches first. Easier to figure out what I actually wanted.',
      'Distance and one marker type is plenty to start with. Add more later if you need it.',
    ],
  },
  'fov-settings': {
    title: 'What FOV setting works for you?',
    excerpt: 'I widened the view, but now it is harder to judge distance.',
    body: [
      'I bumped FOV up and like seeing more of the sides, but distant survivors look smaller now. Curious where other people landed.',
      'I saved my old setting so I can compare instead of chasing a number from someone else’s setup.',
    ],
    sourceTitle: 'Dead by Daylight field of view: detail and awareness',
    replies: [
      'Small changes worked better for me. Big jumps made the whole game feel strange.',
      'Keep the old profile around. I went back to mine after a few matches.',
    ],
  },
  'aim-smooth': {
    title: 'Soft aim feels jumpy. What should I check?',
    excerpt: 'Trying to make small adjustments without turning every slider at once.',
    body: [
      'My aim feels a little jumpy, but I have also been getting frame drops. Before I change the profile again, what would you check first?',
      'I know changing a bunch of sliders together makes it impossible to tell what helped. Just looking for a sensible first step.',
    ],
    sourceTitle: 'Dead by Daylight soft aim: practice and settings',
    replies: [
      'Check frame rate and input delay first. I spent an hour tuning around a stutter.',
      'Save the current profile, then move one setting a little. You can always roll it back.',
    ],
  },
  'shot-timing-drill': {
    title: 'How do you practise timing a hit?',
    excerpt: 'Looking for a simple drill for ranged hits before playing a full match.',
    body: [
      'I keep throwing too early with ranged powers. Do you have a short drill that helped you get the timing down?',
      'Repeating the same distance seems useful, but I am not sure when to start adding movement.',
    ],
    replies: [
      'I did a few from the same spot first, then started moving. Made the difference pretty obvious.',
      'Do not add movement until the still target feels boring. That is when it started clicking for me.',
    ],
  },
  'skin-info': {
    title: 'Does the skin preview change your real inventory?',
    excerpt: 'Just checking what other players can see before I try the preview.',
    body: [
      'The page says the preview changes what I see locally, not what is on my account. Has anyone checked the difference in a match?',
      'I am mainly trying to understand what appears in a recording and what other players see in-game.',
    ],
    replies: [
      'My inventory stayed the same. It was only the local preview.',
      'I checked a clip too. If it is on your screen, your capture can still record it.',
    ],
  },
  'eac-init': {
    title: 'Game will not launch after the update',
    excerpt: 'I get an anti-cheat error at startup. What details should I send support?',
    body: [
      'The game closes on launch with an anti-cheat message. I have not changed any files yet. Should I verify the install first or send support the error as-is?',
      'I can include my Windows version and the full message. Let me know if there is anything else useful to add.',
    ],
    replies: [
      'Get a screenshot of the full error and check the status notice before reinstalling anything.',
      'Verifying the game files fixed mine. I sent support the exact text when it did not.',
    ],
  },
  'ext-loader': {
    title: 'Where should I get the loader?',
    excerpt: 'I have seen old download links in forum posts and do not want the wrong file.',
    body: [
      'Is the current download only in the buyer portal? There are a few older links floating around, and I would rather not grab the wrong build.',
      'Also, does the status page tell you when a new version is ready after a game update?',
    ],
    replies: [
      'Use the portal link from your order. I would ignore any file someone sends in a DM.',
      'The status page is where I check first. The portal showed the update once it was ready.',
    ],
  },
  'stream-check': {
    title: 'Do you test your OBS scene before going live?',
    excerpt: 'A quick private recording caught something I would have missed on stream.',
    body: [
      'I made a short local recording with the same scene I use on stream. It caught the edge of my HUD getting clipped, so I am glad I checked.',
      'Do you test every capture mode separately, or is one recording enough if you do not change scenes?',
    ],
    replies: [
      'I test game capture and display capture separately. They do not always behave the same.',
      'Once after a layout change is usually enough for me, but I always watch the clip back.',
    ],
  },
  'hwid-check': {
    title: 'How can I tell if it is an account or device restriction?',
    excerpt: 'The notice is vague, and I do not want to guess at the cause.',
    body: [
      'The platform message is not very clear. Is there a reliable way to tell whether it is tied to my account or this PC?',
      'I am saving the notice and screenshots before I contact support. Not sharing credentials with anyone, obviously.',
    ],
    replies: [
      'The wording in the email was the clue for me. Save the whole thing, not just the headline.',
      'I would use the official appeal path first. A random “unban” DM is a bad sign.',
    ],
  },
  'pre-install': {
    title: 'What do you check before installing?',
    excerpt: 'Looking for a short checklist so I do not miss a status notice or the right download.',
    body: [
      'I want to make sure I have the right version and download before setting anything up. What do you usually check first?',
      'I have my order email ready and will follow the guide in order. Anything easy to miss on the first run?',
    ],
    replies: [
      'Status page first, then the current portal download. That order has saved me a couple of times.',
      'Keep the full error message if something goes wrong. Makes support a lot quicker.',
    ],
  },
};
