const endpointBase = "https://fdnd-agency.directus.app";

export async function load() {
    const url = `${endpointBase}/items/teylers_museum_exhibits_sections`;
    const questionsUrl = `${endpointBase}/items/teylers_museum_quiz_questions?fields=id,question,options,explanation_correct,explanation_wrong,exhibit_section_id&filter[exhibit_section_id][_nnull]=true`;
    
    const [res, questionsResponse] = await Promise.all([
        fetch(url),
        fetch(questionsUrl)
    ])

    const { data: eras } = await res.json();
    const { data: questions } = await questionsResponse.json();

    // Goes through each era and makes a new list
    const erasWithQuestion = eras.map((era) => {
        // Searches all questions for the one that belongs to this era
        const question = questions.find((quizQuestion) => quizQuestion.exhibit_section_id === era.id)

        // Returns the era with its question
        return { ...era, question }
    })

    return { eras: erasWithQuestion }
}

export const actions = {
    // Receives the answer when you click Controleer without JavaScript
    checkAnswer: async ({ request }) => {
        const formData = await request.formData();
        const questionId = Number(formData.get("questionId"));
        const chosenKey = formData.get(`question-${questionId}`);

        // Sends back which answer was chosen for which question
        return { questionId, chosenKey };
    }
};