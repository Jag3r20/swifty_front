<template>
    <div class="page">

        <section class="hero">
            <div class="hero-content">
                <h1>Podlahy <span class="accent">Swifty</span></h1>
                <h2>Podlaha, která <span class="accent">vydrží</span>. realizace, která <br><span class="accent">nezastaví</span> váš provoz.</h2>
            </div>
            <div class="hero-circle"></div>
        </section>

        <section class="about">
            <div class="badge">Průběh-spolupráce</div>
            <div class="content">
                <div class="steps">
                    <div v-for="(step, i) in steps" :key="i" class="step">
                        <div class="step-avatar" :style="{ backgroundImage: `url(${step.image})` }"></div>
                        <h3>{{ step.title }}</h3>
                        <p>{{ step.description }}</p>
                    </div>
                </div>
                <button class="cta">Začít<br>Spolupráci</button>
            </div>
        </section>


        <section class="why">
            <div class="badge small">Proč My</div>
            <div class="content">
                <div class="titles">
                    <h4>Smaller Title</h4>
                    <h2>Larger Title</h2>
                </div>
                <div class="cards">
                    <div v-for="card in infoCards" :key="card.title" class="card">
                        <div class="card-header">
                            <i :class="card.icon"></i>
                            <span>{{ card.title }}</span>
                        </div>
                        <p>{{ card.content }}</p>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script>
export default {
    data: () => ({
        steps: [
            { title: 'Domluva', description: 'Společně doladíme detaily a očekávání', image: '/fotecky/chleb.png' },
            { title: 'Provedení', description: 'Postaráme se o kvalitní realizaci podle dohody', image: '/fotecky/miku.png' },
            { title: 'Předání', description: 'Hotový výsledek odevzdáme včas a připravený k použití', image: '/fotecky/vombat.png' }
        ],
        infoCards: [
            { title: 'Card 1', icon: 'mdi-star', content: 'Content for card 1.' },
            { title: 'Card 2', icon: 'mdi-heart', content: 'Content for card 2.' },
            { title: 'Card 3', icon: 'mdi-check', content: 'Content for card 3.' },
            { title: 'Card 4', icon: 'mdi-alert', content: 'Content for card 4.' }
        ]
    })
}
</script>

<style scoped>
.page { margin: 0; padding: 0; }


.hero { 
    background: url('/fotecky/rez.png') center/cover no-repeat; 
    height: 70vh; 
    margin-top: -48px; 
    position: relative; 
    z-index: 1; 
    display: flex; 
    align-items: center; 
    padding-left: 10%; 
}
.hero-content h1 { font: 700 4rem/1 sans-serif; color: rgb(var(--v-theme-on-primary)); margin: 0; padding-left: 40px; }
.hero-content h2 { font: 600 2.5rem/1.2 sans-serif; color: rgb(var(--v-theme-on-primary)); margin: 0.5rem 0 0 0; padding-left: 40px; }
.accent { color: rgb(var(--v-theme-primary)); }
.hero-circle { 
    position: absolute; 
    bottom: -110px; 
    right: -110px; 
    width: 700px; 
    height: 700px; 
    background: url('/fotecky/chleb.png') center/cover; 
    border-radius: 50%; 
}


.about, .why { position: relative; background: rgb(var(--v-theme-surface)); z-index: 2; }
.badge { 
    position: absolute; 
    top: 20px; 
    left: 0; 
    background: rgb(var(--v-theme-primary)); 
    color: rgb(var(--v-theme-on-primary)); 
    font: 700 2.5rem/1 sans-serif; 
    padding: 15px 30px; 
}
.badge.small { left: 20px; font-size: 1.25rem; padding: 10px 20px; }
.content { padding: 250px 10% 100px; }
.why .content { padding: 80px 10% 60px; display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: start; }


.steps { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; margin-bottom: 3rem; text-align: center; }
.step-avatar { 
    width: 300px; 
    height: 300px; 
    border-radius: 50%; 
    background-size: cover; 
    background-position: center; 
    box-shadow: 10px 10px 0 rgb(var(--v-theme-primary)); 
    margin: 0 auto 1rem; 
}
.step h3 { font: 600 1.5rem/1.2 sans-serif; color: rgb(var(--v-theme-on-surface)); margin: 0 0 0.5rem; }
.step p { font: 400 1rem/1.4 sans-serif; color: rgb(var(--v-theme-on-surface)); margin: 0; }


.titles h4 { color: rgb(var(--v-theme-primary)); font: 400 1rem/1 sans-serif; margin: 0 0 0.5rem; }
.titles h2 { font: 700 2.5rem/1.2 sans-serif; color: rgb(var(--v-theme-on-surface)); margin: 0; }


.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
.card { 
    background: rgb(var(--v-theme-surface)); 
    border: 1px solid rgb(var(--v-theme-primary)); 
    border-radius: 12px; 
    box-shadow: 0 4px 10px rgba(255, 126, 71, 0.8); 
    padding: 1rem; 
}
.card-header { display: flex; align-items: center; gap: 10px; font: 600 1.125rem/1 sans-serif; color: rgb(var(--v-theme-on-surface)); margin-bottom: 0.5rem; }
.card i { font-size: 1.25rem; color: rgb(var(--v-theme-secondary)); }
.card p { font: 400 0.875rem/1.4 sans-serif; color: rgb(var(--v-theme-on-surface)); margin: 0; }


.cta { 
    background: rgb(var(--v-theme-primary)); 
    color: rgb(var(--v-theme-on-primary)); 
    border: none; 
    border-radius: 24px; 
    font: 600 1.5rem/1.25 sans-serif; 
    text-transform: uppercase; 
    padding: 18px 36px; 
    min-width: 260px; 
    min-height: 64px; 
    cursor: pointer; 
    display: block; 
    margin: 0 auto; 
}


</style>