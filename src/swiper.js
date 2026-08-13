import Swiper from "swiper";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

let swiperInstance;

// Call after the .swiper element (and its slides) exist in the DOM.
// Safe to call again on re-render — destroys the stale instance first.
export function initSwiper() {
	// swiperInstance?.destroy(true, true);

	swiperInstance = new Swiper(".swiper", {
		modules: [Navigation, Pagination],
		direction: "horizontal",
		loop: true,

		observer: true,
		observeParents: true,

		pagination: {
			el: ".swiper-pagination",
		},

		navigation: {
			nextEl: ".swiper-button-next",
			prevEl: ".swiper-button-prev",
		},
	});

	return swiperInstance;
}

// Wraps a slide-wrapper DOM swap (replaceChildren/append) so loop mode's
// clone slides get torn down and rebuilt around it instead of being wiped
// out mid-mutation, which is what breaks rendering/pagination after a swap.
export function replaceSlides(mutate) {
	swiperInstance?.loopDestroy();
	mutate();
	if (!swiperInstance) return;
	swiperInstance.loopCreate();
	swiperInstance.update();
}

