import { createApp } from "vue";
import "./style.css";
import App from "./App.vue";

createApp(App).mount("#app");
document.addEventListener("contextmenu", (event) => {
    event.preventDefault();
});
