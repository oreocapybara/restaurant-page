import biscuit_choco from "../../assets/items/biscuit_rebisco.png";
import nova from "../../assets/items/pantry_junkfood_nova.png";
import piattos from "../../assets/items/pantry_junkfood_piattos.png";
import sardines from "../../assets/items/pantry_can_sardines.png";
import egg from "../../assets/items/ref_egg.png";
import nestea from "../../assets/items/hanging_nestea_single.png";
import shampoo from "../../assets/items/hanging_head_shoulders_single.png";
import coke from "../../assets/items/ref_drink_coke.png";
import royal from "../../assets/items/ref_drink_royal.png";
import sprite from "../../assets/items/ref_drink_sprite.png";

export default {
	junkfood: [
		{
			name: "Mismo Choco",
			price: 15,
			details: "Choco filled cracker sandwich",
			imgSrc: biscuit_choco,
		},
		{
			name: "Ano Ba? Cheddar",
			price: 25,
			details: "Cheese flavored diamond shaped chips",
			imgSrc: nova,
		},
		{
			name: "Mary Grace Cheese",
			price: 25,
			details: "Cheese flavored diamond shaped chips",
			imgSrc: piattos,
		},
	],
	daily_goods: [
		{
			name: "Old Town Sardines",
			price: 20,
			details: "Canned sardines in tomato soup",
			imgSrc: sardines,
		},
		{
			name: "Egg",
			price: 10,
			details: "It's an egg from the high mountains of Italy",
			imgSrc: egg,
		},
	],
	sachet: [
		{
			name: "Zesty Apple",
			price: 25,
			details: "Apple flavored iced-tea",
			imgSrc: nestea,
		},
		{
			name: "Knees and Toes",
			price: 25,
			details: "Clears dandruff",
			imgSrc: shampoo,
		},
	],

	drinks: [
		{
			name: "Soda Soda",
			price: 15,
			details: "A refreshing drink. Can be used to clean toilets",
			imgSrc: coke,
		},
		{
			name: "Sharmaigne",
			price: 15,
			details: "Not orange, Sharmaigne.",
			imgSrc: royal,
		},
		{
			name: "Aseprite",
			price: 15,
			details: "Get me an Aseprite. Get it?",
			imgSrc: sprite,
		},
	],
};
