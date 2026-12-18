import { mountCampaign } from "./campaign";
import "./common.css";
import { mountBattle } from "./battle";
import { mountCommands } from "./commands";

const scene = document.querySelector<HTMLElement>("#scene");
if (!scene) throw new Error("Missing scene");

const params = new URLSearchParams(location.search);
const view = params.has("commands") ? "?commands" : params.has("campaign") ? "?campaign" : "";
document.querySelector(`nav a[href="/${view}"]`)?.setAttribute("aria-current", "page");
if (view === "?commands") mountCommands(scene);
else if (view === "?campaign") mountCampaign(scene);
else mountBattle(scene);
