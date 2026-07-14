'use server'

import { revalidatePath } from "next/cache";
import { saveMeal } from "./meals"
import { redirect } from "next/navigation";

function isInvalidText(text) {
    return !text || text.trim() === '';
}

export async function shareMeal(prevSate, formData) {
    const mealData = {
        title: formData.get('title'),
        summary: formData.get('summary'),
        instructions: formData.get('instructions'),
        image: formData.get('image'),
        creator: formData.get('name'),
        creator_email: formData.get('email'),
    };

    if (isInvalidText(mealData.title) ||
        isInvalidText(mealData.summary) ||
        isInvalidText(mealData.instructions) ||
        isInvalidText(mealData.creator) ||
        isInvalidText(mealData.creator_email) ||
        !mealData.creator_email.includes('@') ||
        !mealData.image ||
        mealData.image.size === 0) {
        return { message: 'Invalid input' };
    }
    await saveMeal(mealData);
    revalidatePath('/meals');
    redirect('/meals');
}