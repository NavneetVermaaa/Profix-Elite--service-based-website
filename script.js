gsap.registerPlugin(ScrollTrigger);

gsap.from(".hero-content", { y: 60, opacity: 0, duration: 1.2 });
gsap.from(".service-card", {
    scrollTrigger: "#services",
    y: 40,
    opacity: 0,
    stagger: .2
});
gsap.from(".testimonial-card", {
    scrollTrigger: ".testimonials",
    scale: .9,
    opacity: 0
});
