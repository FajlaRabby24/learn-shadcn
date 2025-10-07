import { AnimatedList } from "@/components/ui/animated-list";
import { Button } from "@/components/ui/button";
import { DrawerDemo } from "@/components/ui/DrawerDemo";
import { RainbowButton } from "@/components/ui/rainbow-button";
import { Ripple } from "@/components/ui/ripple";

const HomePage = () => {
  return (
    <div>
      Lorem, ipsum dolor sit amet consectetur adipisicing elit. Qui nesciunt
      accusantium odit laborum optio voluptas perferendis eaque dolorum quo
      quos? Nulla sunt sed impedit doloribus, cum est numquam aspernatur
      excepturi!
      <Button variant={"outline"}>Click Me!</Button>
      <DrawerDemo />
      <RainbowButton>Rainbow Button</RainbowButton>
      <Ripple>Ripple</Ripple>
      <AnimatedList>
        <p>Item 1</p>
        <p>Item 2</p>
        <p>Item 3</p>
      </AnimatedList>
    </div>
  );
};

export default HomePage;
