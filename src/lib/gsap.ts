import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger, SplitText);

ScrollTrigger.config({
  ignoreMobileResize: true,
});

export { gsap, ScrollToPlugin, ScrollTrigger, SplitText };
