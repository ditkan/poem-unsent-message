// The Keyboard Remembers — a program that writes one original poem
// about the last message never sent, to /output/entry.txt.
// No network, no extra files, deterministic output.
import { mkdirSync, writeFileSync } from "node:fs";

const POEM = `The Keyboard Remembers

My thumb still knows the way to you.
It wakes before I do, and types
your name in any empty box —
a search bar, a note, a text
I never send.

The keyboard offers back the words
I taught it once: good morning, love,
small coins I spent on you
in other years, in other light.
It does not know you're gone.
It only knows the shape my hands
once made, the practiced curve
of letters leading home.

I let it finish what I start,
then watch the sentence stand there, whole —
a house with all its windows lit
and no one living in it now.

So I erase it, letter by letter,
the way you leave a room: slowly,
so the light goes out in stages.
My thumb forgets a little more
each time. It almost has.
`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", POEM, "utf8");
