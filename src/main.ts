import { mountCampaign } from "./campaign";
import "./common.css";
import { mountBattle } from "./battle";

const scene = document.querySelector<HTMLElement>("#scene");
if (!scene) throw new Error("Missing scene");

const params = new URLSearchParams(location.search);
const view = params.has("campaign") ? "?campaign" : "";
document.querySelector(`nav a[href="/${view}"]`)?.setAttribute("aria-current", "page");
if (view === "?campaign") mountCampaign(scene);
else mountBattle(scene);
