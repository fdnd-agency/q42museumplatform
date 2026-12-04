<script>
	import Header from '$lib/organisms/Header.svelte';
	import Hero from '$lib/organisms/Hero.svelte';
	import { Quiz } from '$lib/index.js'
	import Timeline from '$lib/organisms/Timeline.svelte'
	import PixelateOnScroll from '$lib/molecules/PixelateOnScroll.svelte'

	let { data, form } = $props()
	const { eras, questions } = $derived(data)
</script>

<PixelateOnScroll />
<Header />
<Hero />

<Timeline {eras} />
<Quiz {questions} checkedAnswer={form} />
