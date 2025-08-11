<script lang="ts">
  import { onMount, createEventDispatcher } from 'svelte';

  export let value: string = '';
  export let className = '';

  let editorElement: HTMLDivElement;
  let editorInstance;
  const dispatch = createEventDispatcher();

  onMount(async () => {
    const ClassicEditor = (await import('@ckeditor/ckeditor5-build-classic')).default;

    editorInstance = await ClassicEditor.create(editorElement, {
        // Add custom editor config
        height: '500px' // Won't work natively, needs CSS below
    });

    editorInstance.model.document.on('change:data', () => {
      value = editorInstance.getData();
      dispatch('change', { value });
    });

    // Set initial content
    if (value) {
      editorInstance.setData(value);
    }
  });

  // Optional: cleanup
  // onDestroy(() => {
  //   if (editorInstance) editorInstance.destroy();
  // });
</script>

<div bind:this={editorElement} class={"bg-white border rounded " + className}></div>

<style>
    .ck-editor__editable_inline {
        min-height: 500px;
    }
</style>