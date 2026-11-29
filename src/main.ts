import { createApp } from 'vue'
import '@fontsource-variable/bricolage-grotesque/standard.css'
import '@fontsource-variable/newsreader/wght.css'
import '@fontsource-variable/newsreader/wght-italic.css'
import './styles/main.css'
import App from './App.vue'
import { router } from './router'

createApp(App).use(router).mount('#app')
