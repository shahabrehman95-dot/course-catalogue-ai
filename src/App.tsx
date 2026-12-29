import { ChatNotice } from './chat/ChatNotice.tsx';
import { CourseChat } from './chat/CourseChat.tsx';
import { Catalogue } from './components/Catalogue.tsx';

export function App() {
  return (
    <>
      <main>
        <header>
          <h1>Course catalogue</h1>
          <p>Ten short courses. All of them are made up for this demo.</p>
        </header>
        <ChatNotice />
        <Catalogue />
      </main>
      <CourseChat />
    </>
  );
}
