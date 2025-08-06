// Corrected getCategories function
export const getCategories = async () => {
    const res = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?c=list');
    const data = await res.json();
    return data.meals.map((mdata:any) => mdata.strCategory);
}

export const getAreas = async () => {
    const res = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list');
    const data = await res.json();
    return data.meals.map((mdata:any) => mdata.strArea);
}


export const getRecipesByCategory = async (catagory: string) => {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${catagory}`);
    const data = await res.json();
    console.log("getRecipesByCategory", data);
    return data.meals || [];
}

export const getRecipesByAreas = async (area:string) => {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
    const data = await res.json();
    console.log("getRecipesByAreas", data);
    return data.meals || [];
}

export const getRecipe = async (search:string) => {
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
    if(!res.ok) {
        throw new Error('Recipe not found');
    }
    const data = await res.json();
    return data.meals || [];
}


export const getRendomRecipe = async() =>{
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/random.php`);
    const data = await res.json();
    return data.meals[0];
}