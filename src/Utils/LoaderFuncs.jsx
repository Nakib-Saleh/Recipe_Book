export const loadAllCatagories = async () => {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
    
    if (!response.ok) {
      throw new Response("Page not found", { status: 404 });
    }
    return response.json();
};


export const loadCategoryDishes = async({params}) =>{
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${params.category}`);
    if (!response.ok) {
        throw new Response("Page not found", { status: 404 });
    }
    return response.json();
}

export const loadAllAreas = async () => {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
    
    if (!response.ok) {
      throw new Response("Page not found", { status: 404 });
    }
    return response.json();
};

export const loadAreaDishes = async({params}) =>{

    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${params.area}`);
    
    if (!response.ok) {
        throw new Response("Page not found", { status: 404 });
    }
    return response.json();
}

export const loadAllIngredients = async () => {
    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
    
    if (!response.ok) {
      throw new Response("Page not found", { status: 404 });
    }
    return response.json();
};


export const loadIngredientDishes = async({params}) =>{

    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${params.ingredient}`);
    
    if (!response.ok) {
        throw new Response("Page not found", { status: 404 });
    }
    return response.json();
}

export const loadMeal = async({params}) =>{

    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${params.id}`);
    
    if (!response.ok) {
        throw new Response("Page not found", { status: 404 });
    }
    return response.json();
}

export const loadSearchRes = async({params}) =>{

    const response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${params.id}`);
    
    if (!response.ok) {
        throw new Response("Page not found", { status: 404 });
    }
    return response.json();
}

export const loadPopularMeals = async () => {
    // Fetch multiple random meals to get variety
    const promises = [];
    for (let i = 0; i < 20; i++) {
        promises.push(
            fetch('https://www.themealdb.com/api/json/v1/1/random.php')
                .then(response => response.json())
        );
    }
    
    try {
        const results = await Promise.all(promises);
        const meals = results.map(result => result.meals[0]).filter(meal => meal);
        
        // Remove duplicates based on meal ID
        const uniqueMeals = meals.filter((meal, index, self) => 
            index === self.findIndex(m => m.idMeal === meal.idMeal)
        );
        
        return { meals: uniqueMeals };
    } catch (error) {
        throw new Response("Failed to fetch popular meals", { status: 500 });
    }
};