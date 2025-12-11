import ModalProvider from "@/provider/modal-provider";
import SessionProvider from "./provider/session-provider";
import RootRoute from "./root-route";

export default function App() {
  return (
    <SessionProvider>
      <ModalProvider>
        <RootRoute />
      </ModalProvider>
    </SessionProvider>
  );
}
// KqIKlCU6Mq9LkPWd
