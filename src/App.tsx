import Text from "./components/text";
import TrashIcon from "./assets/icons/trash-regular.svg?react";

export default function App() {
  return (
    <div className="flex flex-col gap-2">
      <Text variant="body-md-bold" className="text-pink-base">
        How is it going?!
      </Text>
      <Text className="text-pink-base">How is it going?!</Text>
      <Text variant="body-md-bold">How is it going?!</Text>
      <Text>Take the dog for a walk</Text>

      <div className="flex gap-1">
        <TrashIcon className="fill-pink-base" />
      </div>
    </div>
  );
}
