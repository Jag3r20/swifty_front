<template>
    <v-container fluid class="pa-0 ma-0">
        <v-row class="test">
            <v-col cols="12" class="first h-100">
                <div class="outer">
                    <div class="inner">
                        <div class="bg one">
                            <h2 class="section-heading">Scroll down</h2>
                        </div>
                    </div>
                </div>
            </v-col>
            <v-col cols="12" class="h-100 second">
                <div class="outer">
                    <div class="inner">
                        <div class="bg">
                            <h2 class="section-heading">Animated with GSAP</h2>
                        </div>
                    </div>
                </div>
            </v-col>
            <v-col cols="12" class="h-100 third">
                <div class="outer">
                    <div class="inner">
                        <div class="bg">
                            <h2 class="section-heading">GreenSock</h2>
                        </div>
                    </div>
                </div>
            </v-col>
            <v-col cols="12" class="h-100 fourth">
                <div class="outer">
                    <div class="inner">
                        <div class="bg">
                            <h2 class="section-heading">Animation platform</h2>
                        </div>
                    </div>
                </div>
            </v-col>
            <v-col cols="12" class="h-100 fifth">
                <div class="outer">
                    <div class="inner">
                        <div class="bg">
                            <h2 class="section-heading">Keep scrolling</h2>
                        </div>
                    </div>
                </div>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup>
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { onMounted } from "vue";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger);

onMounted(() => {
    const sections = gsap.utils.toArray("section");
    const images = document.querySelectorAll(".bg");
    const headings = gsap.utils.toArray(".section-heading");
    const outerWrappers = gsap.utils.toArray(".outer");
    const innerWrappers = gsap.utils.toArray(".inner");

    document.addEventListener("wheel", handleWheel);
    document.addEventListener("touchstart", handleTouchStart);
    document.addEventListener("touchmove", handleTouchMove);
    document.addEventListener("touchend", handleTouchEnd);

    let listening = false,
        direction = "down",
        current,
        next = 0;

    const touch = {
        startX: 0,
        startY: 0,
        dx: 0,
        dy: 0,
        startTime: 0,
        dt: 0
    };

    const tlDefaults = {
        ease: "slow.inOut",
        duration: 1.25
    };

    const splitHeadings = headings.map((heading) => {
        return new SplitText(heading, {
            type: "chars, words, lines",
            linesClass: "clip-text"
        });
    });

    function revealSectionHeading() {
        return gsap.to(splitHeadings[next].chars, {
            autoAlpha: 1,
            yPercent: 0,
            duration: 1,
            ease: "power2",
            stagger: {
                each: 0.02,
                from: "random"
            }
        });
    }

    gsap.set(outerWrappers, { yPercent: 100 });
    gsap.set(innerWrappers, { yPercent: -100 });

    // Slides a section in on scroll down
    function slideIn() {
        // The first time this function runs, current is undefined
        if (current !== undefined) gsap.set(sections[current], { zIndex: 0 });

        gsap.set(sections[next], { autoAlpha: 1, zIndex: 1 });
        gsap.set(images[next], { yPercent: 0 });
        gsap.set(splitHeadings[next].chars, { autoAlpha: 0, yPercent: 100 });

        const tl = gsap
            .timeline({
                paused: true,
                defaults: tlDefaults,
                onComplete: () => {
                    listening = true;
                    current = next;
                }
            })
            .to([outerWrappers[next], innerWrappers[next]], { yPercent: 0 }, 0)
            .from(images[next], { yPercent: 15 }, 0)
            .add(revealSectionHeading(), 0);

        if (current !== undefined) {
            tl.add(
                gsap.to(images[current], {
                    yPercent: -15,
                    ...tlDefaults
                }),
                0
            ).add(
                gsap
                    .timeline()
                    .set(outerWrappers[current], { yPercent: 100 })
                    .set(innerWrappers[current], { yPercent: -100 })
                    .set(images[current], { yPercent: 0 })
                    .set(sections[current], { autoAlpha: 0 })
            );
        }

        tl.play(0);
    }

    // Slides a section out on scroll up
    function slideOut() {
        gsap.set(sections[current], { zIndex: 1 });
        gsap.set(sections[next], { autoAlpha: 1, zIndex: 0 });
        gsap.set(splitHeadings[next].chars, { autoAlpha: 0, yPercent: 100 });
        gsap.set([outerWrappers[next], innerWrappers[next]], { yPercent: 0 });
        gsap.set(images[next], { yPercent: 0 });

        gsap
            .timeline({
                defaults: tlDefaults,
                onComplete: () => {
                    listening = true;
                    current = next;
                }
            })
            .to(outerWrappers[current], { yPercent: 100 }, 0)
            .to(innerWrappers[current], { yPercent: -100 }, 0)
            .to(images[current], { yPercent: 15 }, 0)
            .from(images[next], { yPercent: -15 }, 0)
            .add(revealSectionHeading(), ">-1")
            .set(images[current], { yPercent: 0 });
    }

    function handleDirection() {
        listening = false;

        if (direction === "down") {
            if (next >= sections.length) {

            } else {
                next = current + 1;
                slideIn();
            }
        }

        if (direction === "up") {
            next = current - 1;
            if (next < 0) next = sections.length - 1;
            slideOut();
        }
    }

    function handleWheel(e) {
        if (!listening) return;
        direction = e.wheelDeltaY < 0 ? "down" : "up";
        handleDirection();
    }

    function handleTouchStart(e) {
        if (!listening) return;
        const t = e.changedTouches[0];
        touch.startX = t.pageX;
        touch.startY = t.pageY;
    }

    function handleTouchMove(e) {
        if (!listening) return;
        e.preventDefault();
    }

    function handleTouchEnd(e) {
        if (!listening) return;
        const t = e.changedTouches[0];
        touch.dx = t.pageX - touch.startX;
        touch.dy = t.pageY - touch.startY;
        if (touch.dy > 10) direction = "up";
        if (touch.dy < -10) direction = "down";
        handleDirection();
    }


});

</script>
<style scoped lang="scss">
@import url("https://fonts.googleapis.com/css2?family=Bebas+Neue&display=swap");
@import url("https://fonts.googleapis.com/css2?family=Cormorant+Garamond&display=swap");

$bg-gradient: linear-gradient(180deg,
        rgba(0, 0, 0, 0.6) 0%,
        rgba(0, 0, 0, 0.3) 100%);

.first {
    .bg {
        background-image: $bg-gradient,
            url(https://images.unsplash.com/photo-1617478755490-e21232a5eeaf?crop=entropy&cs=srgb&fm=jpg&ixid=MnwxNDU4OXwwfDF8cmFuZG9tfHx8fHx8fHx8MTYxNzU1NjM5NA&ixlib=rb-1.2.1&q=75&w=1920);
    }
}

.second {
    .bg {
        background-image: $bg-gradient,
            url("https://images.unsplash.com/photo-1617128734662-66da6c1d3505?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MnwxNDU4OXwwfDF8cmFuZG9tfHx8fHx8fHx8MTYxNzc3NTM3MA&ixlib=rb-1.2.1&q=75&w=1920");
    }
}

.third {
    .bg {
        background-image: $bg-gradient,
            url(https://images.unsplash.com/photo-1617438817509-70e91ad264a5?crop=entropy&cs=srgb&fm=jpg&ixid=MnwxNDU4OXwwfDF8cmFuZG9tfHx8fHx8fHx8MTYxNzU2MDk4Mg&ixlib=rb-1.2.1&q=75&w=1920);
    }
}

.fourth {
    .bg {
        background-image: $bg-gradient,
            url(https://images.unsplash.com/photo-1617412327653-c29093585207?crop=entropy&cs=srgb&fm=jpg&ixid=MnwxNDU4OXwwfDF8cmFuZG9tfHx8fHx8fHx8MTYxNzU2MDgzMQ&ixlib=rb-1.2.1&q=75&w=1920);
    }
}

.fifth {
    .bg {
        background-image: $bg-gradient,
            url("https://images.unsplash.com/photo-1617141636403-f511e2d5dc17?crop=entropy&cs=srgb&fm=jpg&ixid=MnwxNDU4OXwwfDF8cmFuZG9tfHx8fHx8fHx8MTYxODAzMjc4Mw&ixlib=rb-1.2.1&q=75w=1920");
        background-position: 50% 45%;
    }
}
</style>