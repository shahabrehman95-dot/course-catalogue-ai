# Course catalogue with AI chat

A one-page catalogue of 10 fictional courses with search, a level filter and an AI chat that answers questions such as "Which course suits a beginner with 5 hours a week?".

The chat uses [AI Connect](https://github.com/tensorpass/aiconnect), so answers run on the visitor's own AI account. The app has no backend and no provider API key.

## Screenshot

![The course catalogue with the AI chat open](docs/screenshot.png)

## Demo video

[Watch the demo (Loom)](https://www.loom.com/share/8bfb071a92e54f50b96859b3a60ebcf3)

## Run it

You need Node.js 22.13 or later. It also built on 20.19.2, with an install warning (see [NOTES.md](NOTES.md)).

```bash
npm install
npm run dev        # development server, address shown in the terminal
npm run typecheck
npm run build      # type check and production build into dist/
npm run preview    # serve that build
```

### Optional: site key

With a TensorPass site key, AI Connect also offers a few free answers and "Sign in with TensorPass".

```bash
npx @tensorpass/aiconnect site-key <your-domain>
cp .env.example .env.local   # then paste the key into it
```

The key is public by design, since it ends up in the page. `.env.local` is not committed.

## How AI Connect is used

| Part | File | What it does |
| --- | --- | --- |
| `AiConnect` client and `AiConnectProvider` | [src/main.tsx](src/main.tsx) | One connection for the whole page |
| A `ToolSource` with `list_courses` | [src/chat/courseTools.ts](src/chat/courseTools.ts) | Lets the AI read the course data, in the browser |
| `AiChatPopup` | [src/chat/CourseChat.tsx](src/chat/CourseChat.tsx) | The chat window, with the instructions and a topic guard |
| `useAiConnect` and `ConnectButton` | [src/chat/ChatNotice.tsx](src/chat/ChatNotice.tsx) | Explains what the visitor needs to do |

What happens when a visitor asks a question:

1. The popup sends the instructions, the question and the description of `list_courses` to the visitor's AI.
2. The AI asks to run `list_courses`.
3. The SDK runs it in the browser and sends back the courses from [src/data/courses.ts](src/data/courses.ts).
4. The AI writes its answer, which streams into the popup.

To connect an AI, the visitor uses [AI Wallet](https://tensorpass.app/wallet) or one of the sign-ins the connect window offers. The catalogue works without any of them.

## Limitations

- "Answer only from the course data" is an instruction to the model, not a guarantee. It can still be wrong.
- The answering model is the visitor's choice, so quality differs between visitors.
- All 10 courses are sent on each lookup. A large catalogue would need a search tool with arguments.
- Without AI Wallet, a web sign-in token is kept in the site's `localStorage`, where any script on the page can read it.
- Questions and course data go to the visitor's AI provider, or to TensorPass's free answers if a site key is set.
- The chat interface comes from the SDK and is English only here.
- AI Connect adds a lot of JavaScript: the main file is about 210 KB gzipped, against about 70 KB without the chat.
- There are no automated tests in the repository.
