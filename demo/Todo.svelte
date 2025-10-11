<script>
    let todos = $state([]);
    let newTodoBody = $state("");

    function addTask () {
        if (newTodoBody.trim() !== "") {
            todos.push({
                text: newTodoBody,
                completed: false,
            });
            newTodoBody = "";
        }
    }
</script>

<h1 class="font-size-6 margin-all-4">To.Do</h1>
<input-area class="margin-all-4">
    <input type="text" bind:value={newTodoBody} placeholder="New task">
    <button onclick={addTask}>add task</button>
</input-area>
<list-area>
    <ul class="margin-all-4 list-style-none">
    {#each todos as todo, index (todo.text)}
        <li>{todo.text}
            <button class="collapsed" onclick="{() => todos.splice(index, 1)}">x</button>
        </li>
    {/each}
    </ul>
</list-area>

<style>
</style>
