import { mountCampaign } from "./campaign";
import "./common.css";
import { mountBattle } from "./battle";

const scene = document.querySelector<HTMLElement>("#scene");
if (!scene) throw new Error("Missing scene");
const campaign = new URLSearchParams(location.search).has("campaign");
document.querySelectorAll("nav a")[Number(campaign)]?.setAttribute("aria-current", "page");
if (campaign) mountCampaign(scene);
else mountBattle(scene);
