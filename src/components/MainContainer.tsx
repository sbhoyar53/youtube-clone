import ButtonList from "./ButtonList";
import { VideoContainerWithLoading } from "./VideoContainer";

const MainContainer = () => {
  return (
    <main className="flex-1 p-4 overflow-y-auto h-[calc(100vh-57px)]">
      <ButtonList />
      <div className="mt-4">
        <VideoContainerWithLoading />
      </div>
    </main>
  );
};

export default MainContainer;
