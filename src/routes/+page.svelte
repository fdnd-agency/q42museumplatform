<script>
	import Header from '$lib/organisms/Header.svelte';
	import Hero from '$lib/organisms/Hero.svelte';
	import Timeline from '$lib/organisms/Timeline.svelte'

	let { data, form } = $props()
	const { eras } = $derived(data)
	let correctQuestionIds = $state([])
	const totalQuestions = $derived(eras.filter((era) => era.question).length)

	function updateScore(questionId, isCorrect) {
		if (isCorrect) {
			if (!correctQuestionIds.includes(questionId)) {
				correctQuestionIds = [...correctQuestionIds, questionId]
			}
		} else {
			correctQuestionIds = correctQuestionIds.filter((id) => id !== questionId)
		}
	}
</script>

<Header score={correctQuestionIds.length} total={totalQuestions} />
<Hero />

<Timeline {eras} checkedAnswer={form} onAnswerChange={updateScore} />