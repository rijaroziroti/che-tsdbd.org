import type { BlogBlock } from './types';

/** Practical, plain-language sections that bring short guides up to a useful length. */
export const PLAIN_LONGFORM_ADDITIONS: Record<string, BlogBlock[]> = {
  'map-overlay': [
    { type: 'h2', text: 'Set up a map view you can read quickly' },
    { type: 'p', text: 'Start with only the markers you use. Put the map where it does not cover the game view, then make it large enough to read without leaning toward the screen. Use a close view when checking a nearby room or path. Use a wider view when planning a trip across the map. If you cannot tell what a marker means at a glance, check its label or turn it off. Keep teammate and other-player colors easy to tell apart. Try the layout in a quiet area first, then check it in a busy one. Make one change at a time so you can tell whether it helped.' },
  ],
  vehicles: [
    { type: 'h2', text: 'Use vehicle information to plan a trip' },
    { type: 'p', text: 'Before you leave, check your destination, the route, and how much space you have for supplies. A vehicle marker can help you find a ride again, but it cannot tell you whether the road is safe or whether the vehicle has enough fuel. Look at the game world and listen for nearby activity before moving. If you travel with a group, agree on a meeting place in case someone gets separated. Keep one clear map marker for the vehicle you mean to return to, and remove old markers when you no longer need them.' },
  ],
  cameras: [
    { type: 'h2', text: 'Make the view easier to follow' },
    { type: 'p', text: 'A clear screen helps you notice movement without losing sight of the world around you. First choose a display size and resolution that make text readable. Then place any optional map or marker window away from the center of the screen. If labels overlap, show fewer labels before making them smaller. Try a short walk through both a bright area and a dark one. Some colors that look clear in a menu can be hard to see in the game. Ask a friend to watch a short recording if you stream or record; what looks clear to you may cover something important in the video.' },
  ],
  roles: [
    { type: 'h2', text: 'Give each player a simple job' },
    { type: 'p', text: 'A group does not need a strict plan, but a few clear jobs can stop everyone from trying to do the same thing. One person can watch the map and call out the route. Another can carry extra healing items or supplies. A third can keep an eye on nearby threats while the group works. Change jobs when someone runs low on supplies or needs a break. Keep callouts short: say where you are, what you saw, and what you need. If the plan changes, tell the group before moving away. After an activity, take a minute to talk about what went well and what felt confusing. Use that to change one part of the next plan.' },
    { type: 'h2', text: 'Make room for different play styles' },
    { type: 'p', text: 'Some people like to lead, while others prefer to gather, build, or support the group. Let each person choose a job they enjoy when the task allows it. Check in before a difficult activity so no one feels pushed into a role they do not understand. If a player is new, explain the plan in a few simple steps and show them where to meet. A friendly group is more likely to stay together and learn from a mistake.' },
  ],
  free: [
    { type: 'h2', text: 'Check a download before you open it' },
    { type: 'p', text: 'A free download can be tempting, but a file name and a nice picture do not prove who made it. Check where the link came from. Be careful with files sent by strangers, shortened links, and password-protected archives that hide what is inside. Do not enter your game password or email code into a page you reached from a random message. Do not switch off your computer’s security tools because an unknown download asks you to. If the file claims to give free items or special access, check the game’s official pages instead. If you already downloaded a file and are unsure about it, do not run it. Delete it with your normal security software and change a password only through the real service website.' },
    { type: 'h2', text: 'Know what a paid product page should explain' },
    { type: 'p', text: 'Before paying, check the product name, price, access period, supported game version, and how delivery works. Look for a current status note and a clear support route. A seller should be able to explain what a feature does in ordinary words. Keep the order receipt and do not share passwords or one-time codes with support. If the checkout page shows a different product or term from the one you chose, stop and ask before paying. These simple checks do not remove every risk, but they can help you avoid a fake file or a purchase you did not mean to make.' },
  ],
  steam: [
    { type: 'h2', text: 'Keep a clean copy of your game setup' },
    { type: 'p', text: 'Write down which launcher you use and where the game is installed. Keep enough free space for updates. If the game stops opening, use the launcher’s file-check option before deleting folders or downloading repair tools from a forum. Note the exact error and when it appears. If the game works by itself but fails after another program starts, close that program and try again. Check the official game notices for known problems before changing security settings. A small note with your game version, Windows version, and graphics driver can save time when you ask for help.' },
  ],
  settings: [
    { type: 'h2', text: 'Change settings in a calm order' },
    { type: 'p', text: 'Start with the game’s own settings. Pick a comfortable resolution, set a frame limit your PC can hold, and make sure text is easy to read. If the picture stutters, lower one demanding option such as shadows or effects, then test the same place again. Do not change five things at once. If the change makes the game look worse without helping, put it back. Save a screenshot of settings that work. This gives you a safe starting point after an update or a driver change.' },
    { type: 'h2', text: 'Check comfort as well as speed' },
    { type: 'p', text: 'A good setting is one you can use for a full session without strain. If the screen feels too bright, adjust it in a dark and a bright area. If the camera feels uncomfortable, try a smaller change and walk around before deciding. Move chat and map windows away from the center of the view. Keep important text large enough to read from your normal seat. If you use a laptop, connect its charger and choose a power mode that does not slow the game down.' },
  ],
  'oncehuman-combat-assist-silent-magic-bullet': [
    { type: 'h2', text: 'Ask what a feature actually changes' },
    { type: 'p', text: 'Names such as “silent aim” or “magic bullet” can mean different things on different product pages. Ask for a plain explanation: does the feature move the view, change which target is chosen, or change how a shot is reported? Ask which game version and mode were checked. A short clip by itself may not answer those questions, especially if it has no date or settings shown. Treat a feature as unconfirmed when the seller cannot describe it clearly. Never read a dramatic name as proof that a feature works or that it is allowed by the game rules.' },
  ],
  'oncehuman-resources-aim': [
    { type: 'h2', text: 'Keep resource and aim settings separate' },
    { type: 'p', text: 'Resource markers and aim controls solve different problems. A marker may help you notice an item, while aim controls affect how you use a weapon. Turn on one kind at a time and check whether it helps with the task you chose. If a marker covers the item or a control feels hard to manage, change that setting alone. Keep a simple note of the name and value that worked. This makes it easier to restore your setup after an update and gives support a clear detail if something changes.' },
  ],
  'oncehuman-esp-ESP': [
    { type: 'h2', text: 'Choose markers by the question they answer' },
    { type: 'p', text: 'Before enabling a marker, ask what you want to learn from it. A distance label may help you judge how far away someone is. A name or team color may help you tell players apart. An item marker may help you find a resource. If two markers answer the same question, keep the clearer one and hide the other. Test the display in a busy area, because a layout that looks tidy in an empty space can become crowded when many objects appear. Turn down the range or number of labels before making every box smaller.' },
  ],
  'oncehuman-movement-macros': [
    { type: 'h2', text: 'Make controls easy to learn and undo' },
    { type: 'p', text: 'Change one key or control at a time. Try it in a safe area and repeat the same action a few times. If the new control conflicts with an existing one, restore the old key before changing anything else. Keep a short list of your default controls so you can return to them after a patch. Avoid running two programs that both change keyboard or mouse input. If a movement tool is not explained in the current product notes, ask what it does before you use it. Do not assume that a feature name tells you how it behaves.' },
  ],
  'oncehuman-patch-day-checklist': [
    { type: 'h2', text: 'A short checklist after a game update' },
    { type: 'p', text: 'First let the game finish updating. Restart the launcher if it asks you to, then open the game without optional tools. Check that you can reach the main menu and load into a familiar area. If the game itself has a problem, use the launcher’s file-check option and read the official update notes. Next check the current product status and supported game version. Do not use an old file just because it worked before the update. If an error appears, copy its exact words and note the time. Send that information to the proper support team instead of making several changes at once.' },
    { type: 'p', text: 'Once everything is confirmed, turn on only one optional tool at a time. Test it briefly, then check the display, controls, and frame rate. Keep your old settings saved until the new version has worked the way you expect. If status still says Updating or Testing, wait for a clear notice. A short pause is safer than guessing which file matches the new game version.' },
  ],
  'oncehuman-combat-assist-esp-explained': [
    { type: 'h2', text: 'Try one setting at a time' },
    { type: 'p', text: 'Start by checking the activation key. Make sure it does not match a game control you use often. Then choose one simple target or display option and test it in a quiet area. If it behaves as expected, save that setup before trying another option. If it feels jumpy or hard to control, return to the saved setting instead of raising several values together. A clear note should include the game version, setting name, and what you saw. This makes a support question easier to answer and helps you repeat the same test later.' },
  ],
  'oncehuman-accounts': [
    { type: 'h2', text: 'Keep account problems separate from PC problems' },
    { type: 'p', text: 'A game that will not open is not the same as an account notice. Write down what happens and when. If the game fails before you sign in, check the launcher, game files, and official help page. If a message says the account is limited, follow the game provider’s appeal steps. Do not send a password or email code to someone who says they can fix it. Keep screenshots, dates, and case numbers in one folder. This gives official support the facts and helps you avoid paying for a tool that cannot solve the problem.' },
    { type: 'h2', text: 'Keep your proof in one place' },
    { type: 'p', text: 'Save the notice, the date it appeared, and any reply you receive. Use a folder with clear names such as “notice,” “receipt,” and “support reply.” Keep the original files so the dates remain easy to check. When you contact official support, explain what happened in order and ask one direct question. Do not add guesses about why the account was limited. A clear timeline helps the support team understand your case and makes it easier for you to follow the next step.' },
  ],
  'what-are-oncehuman-cheats': [
    { type: 'h2', text: 'Read a product page from top to bottom' },
    { type: 'p', text: 'Start with the product name and a plain description of what it does. Check the feature list, supported game version, Windows needs, access period, and delivery steps. Look for anything that is sold separately. If a feature is not listed, do not assume it is included. Compare the page with the current status notice before paying. Ask support one clear question if something important is missing. Save the answer with the order details so you know what was promised and which version was current when you bought.' },
  ],
  'undetected-oncehuman-cheats': [
    { type: 'h2', text: 'Treat status as a dated update' },
    { type: 'p', text: 'Status can tell you that a product is offered, paused, or being checked. It cannot promise that it will always work or that an account will never receive action. Look at the date, the game version, and the exact words used. If the game updated after the status note, ask whether the new version has been checked. Be careful with anyone who promises a tool can never be found. Keep account passwords private and read the game’s rules before using third-party software. A careful choice starts with clear information, not a promise of zero risk.' },
  ],
  'console-cmds': [
    { type: 'h2', text: 'Check who can use a command' },
    { type: 'p', text: 'A command shown in a video may only work for a server owner, a private test, or an older game version. Find out where it was used and what permission the player had. Check a trusted guide for the exact spelling and what the command changes. If it fails, read the message instead of trying random commands. Keep a copy of your settings before making changes. Never paste a script from a stranger into a Windows terminal because an in-game command did not work. A game console and a computer command window are different tools.' },
  ],
  'runner-roles': [
    { type: 'h2', text: 'Start with one goal for the group' },
    { type: 'p', text: 'Before a group session, agree on one simple goal: finish a task, gather supplies, explore a new area, or help a teammate. A clear goal makes it easier to choose what to carry and where to go. If everyone has a different plan, the group can split up and lose time. Pick a meeting place and agree on what to do if someone gets separated. Keep the first trip short so the group can learn how the plan feels.' },
    { type: 'h2', text: 'Give people jobs that fit the task' },
    { type: 'p', text: 'Jobs do not need special names. One player can check the map and lead the route. Another can carry extra healing items. Someone else can watch the area while the group gathers or works. Swap jobs when a person runs low on supplies or wants to try another role. Make sure each person knows where the group is going and how to ask for help. If a job is no longer useful, change it rather than keeping a plan that slows everyone down.' },
    { type: 'h2', text: 'Use short, clear callouts' },
    { type: 'p', text: 'A good callout gives the group useful information fast. Say where you are, what you noticed, and what you need. For example: “Two players by the east road; I need help near the truck.” Avoid long stories while something is happening. If you are not sure what you saw, say so. This helps the group avoid treating a guess as fact. Agree on simple names for places before leaving so everyone means the same thing.' },
    { type: 'h2', text: 'Keep the group together without crowding' },
    { type: 'p', text: 'Stay close enough to help, but do not stand in the same doorway or block a teammate’s view. Give each person room to move and watch a different direction. Before crossing an open area, check that everyone is ready. If one person needs time to sort their inventory, wait somewhere safe instead of moving far ahead. A group that moves at a steady pace is often easier to manage than a group that rushes and has to turn back.' },
    { type: 'h2', text: 'Review the plan after a run' },
    { type: 'p', text: 'At the end, ask what helped and what caused trouble. Maybe the route was too long, one player carried too much, or the callouts were unclear. Pick one thing to change next time and keep the rest familiar. This makes it easier to tell whether the change helped. Keep shared settings and map notes simple so a new group member can understand them too. The aim is to help everyone play together, not to make a complicated list of rules.' },
    { type: 'h2', text: 'Plan supplies before you leave' },
    { type: 'p', text: 'Before setting out, agree on who will carry healing items, food, ammunition, and room for useful finds. No one person needs to carry everything. If the trip is long, choose a place to stop and check supplies. A short pause can prevent the group from running out of an important item far from home. When the activity ends, put shared items back in storage and note what the group needs next time.' },
    { type: 'h2', text: 'Help a teammate without losing the plan' },
    { type: 'p', text: 'If someone gets lost or needs help, stop and ask where they are before the rest of the group moves. One player can go to them while others wait in a safe place or continue a simple task. Say the meeting point out loud and keep it the same until everyone is together. If the group has to turn back, explain why in a calm way. A clear choice is easier to follow than several players moving in different directions.' },
    { type: 'h2', text: 'Keep new players welcome' },
    { type: 'p', text: 'A new player may not know a route, a map name, or a group shortcut. Explain it once and give them time to try. Avoid filling voice chat with several instructions at the same time. Ask whether the plan is clear before starting a hard activity. If a mistake happens, help the player learn the next step instead of blaming them. Small, patient explanations help the whole group play better and make future sessions more enjoyable.' },
  ],
  elite: [
    { type: 'h2', text: 'Check what is available today' },
    { type: 'p', text: 'Older tier names can stay in saved links, screenshots, or messages after a product changes. Start with the current products page and compare the names shown there. Do not pay for a tier based only on an old video. Check the product description, feature list, access period, and current status. If an older name appears at checkout, ask support which current product it matches before you pay. Keep a copy of the answer and your receipt.' },
    { type: 'h2', text: 'Compare features, not labels' },
    { type: 'p', text: 'Write down what you need in plain words. Then check which current product lists that feature. A name such as “Elite” does not tell you what is included. Look for details about display options, aim controls, supported game version, and setup. If two products list the same feature, compare their limits and price. If the page does not explain a difference, ask support instead of guessing.' },
    { type: 'h2', text: 'Check the full cost and delivery' },
    { type: 'p', text: 'Before choosing, check how long access lasts, whether it renews, how updates are delivered, and what the refund terms say. Some utilities may need a separate purchase. Do not assume they come with a main product because they appear on the same page. Confirm the checkout name matches the product you selected. Save the order email and follow the official delivery steps. These checks help you avoid paying for an old name that no longer matches the current listing.' },
    { type: 'h2', text: 'Ask a clear question when details are missing' },
    { type: 'p', text: 'A useful support question names the old product label, the page where you saw it, and the feature you want. Ask which current listing replaces it and whether the feature is available for your game version. A clear reply should name the current product and explain any difference. If the answer is unclear, wait before buying. Check the [current product pages](/products/oncehuman-cheats/) and [status page](/status/) again on the day you decide.' },
    { type: 'h2', text: 'Do not guess from a product name' },
    { type: 'p', text: 'A tier name is only a label. It does not tell you which features are included, how long access lasts, or what computer setup is supported. Read the full listing and look for a clear answer to each of those questions. If you only see a short headline, ask for the details in writing. Save that reply with your receipt so you can check it later. This small step is useful when a product name changes or an old link still appears in a message.' },
    { type: 'h2', text: 'Compare the product to your needs' },
    { type: 'p', text: 'Make a short list of what you want before looking at prices. If you only need one feature, a larger bundle may add cost and extra setup you will not use. Check whether the feature is available now and whether it works with your game version. Then compare the access period and support details. Choose the product that clearly matches your list, not the one with the most exciting name.' },
    { type: 'h2', text: 'Pause if the details do not match' },
    { type: 'p', text: 'If a checkout page names a different product, stop before entering payment details. Save a screenshot of the page and ask support to confirm the correct option. Do the same if the price, access period, or feature list is different from the product page. Do not assume the difference will be fixed after payment. A short pause can prevent a wrong purchase and gives support the details they need to answer.' },
  ],
  aimbot: [
    { type: 'h2', text: 'Make a simple aim test' },
    { type: 'p', text: 'Use the same weapon, distance, and target each time you compare a setting. Begin with the game’s normal aim controls, then change one option. Notice whether you move past the target, stop short, or feel pulled away from your normal aim. If the result is hard to control, return to the previous value. Do not change sensitivity, aim strength, and smoothing together. Save a baseline and write down the setting you changed. This makes the next test fair and keeps your controls from becoming confusing.' },
  ],
  esp: [
    { type: 'h2', text: 'Keep the display useful, not busy' },
    { type: 'p', text: 'Choose only the labels that help you make a decision. Try a small range and a clear color for each group. If names and distance labels cover one another, turn off one kind before shrinking everything. Check the screen in a crowded area and in a quiet one. A marker can show a position, but it cannot tell you what someone plans to do. Look at the game itself before acting. Keep one saved layout that you can restore after an update.' },
  ],
  fov: [
    { type: 'h2', text: 'Find a view that feels comfortable' },
    { type: 'p', text: 'Change field of view in small steps. A wider view shows more at the sides, but it can make distant objects look smaller. A narrower view can make objects look larger while showing less around you. Walk through the same area after each change and check whether movement feels comfortable. Keep your display resolution and mouse sensitivity the same during the test. If you feel dizzy or tired, return to the setting that felt better. Save the value so you do not have to guess after a patch.' },
  ],
  bones: [
    { type: 'h2', text: 'Understand target choices before changing them' },
    { type: 'p', text: 'A target option may change which part of a character the tool focuses on, but names can differ between products. Check the current description for the exact choices. Start with one documented option and test it at the same distance and with the same weapon. If the result is hard to control, restore the earlier setting. Do not assume a label means the same thing in every build. When you ask support, share the exact option name, game version, and what happened. This is clearer than saying the whole feature feels wrong.' },
  ],
};
