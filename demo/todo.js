import { mount } from 'svelte';
import '../src/dragonfly.css';
import Todo from './Todo.svelte';

const app = mount(Todo, {
    target: document.getElementById("app-container"),
});

export default app;
