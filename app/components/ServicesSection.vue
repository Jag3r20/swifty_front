<template>
    <v-container fluid class="py-16 px-4 px-md-8">
        <v-row class="align-center">
            <!-- Text Column -->
            <v-col cols="12" md="5" class="pr-md-8">
                <h2 class="text-h3 text-md-h2 font-weight-bold mb-4">
                    Hotovo za víkend
                </h2>
                <p class="text-body-1 text-grey-darken-1 mb-4">
                    Díky <strong>narychlým epoxidovým</strong> a <strong>polyuretanovým pryskyřicím</strong> 
                    dokážeme realizovat kompletní podlahový systém v rekordním čase – bez kompromisů na kvalitě.
                </p>
                
                <!-- Speed advantages -->
                <v-card class="mb-6 bg-secondary" elevation="0">
                    <v-card-text class="pa-4">
                        <div class="d-flex align-center mb-3">
                            <v-icon color="primary" class="mr-2">mdi-clock-fast</v-icon>
                            <span class="text-subtitle-1 font-weight-bold">Naše rychlé materiály</span>
                        </div>
                        <ul class="text-body-2 text-text pl-4 mb-0" style="list-style: disc;">
                            <li class="mb-1">Narychlé epoxidy – schnutí již od 4 hodin</li>
                            <li class="mb-1">Rychlotuhnoucí polyuretany</li>
                            <li class="mb-1">MMA pryskyřice – pochozí za 1 hodinu</li>
                            <li>Realizace bez prachu</li>
                        </ul>
                    </v-card-text>
                </v-card>
                
                <!-- Layer descriptions with timing -->
                <div class="d-flex flex-column ga-3">
                    <!-- Interactive hint -->
                    <div class="d-flex align-center ga-2 text-caption text-grey-darken-1 mb-1">
                        <v-icon size="small" class="hint-icon">mdi-cursor-default-click-outline</v-icon>
                        <span class="d-none d-md-inline">Najeďte myší pro detail</span>
                        <span class="d-md-none">Klikněte pro detail</span>
                    </div>
                    <div v-for="(layer, index) in layers" :key="layer.name" 
                        class="layer-item pa-3"
                        :class="{ 
                            'layer-item-active': activeLayer === index,
                            'layer-item-hint': index === 0 && activeLayer === null && !hasInteracted
                        }"
                        @mouseenter="handleMouseEnter(index)"
                        @mouseleave="handleMouseLeave"
                        @click="toggleLayer(index)">
                        <div class="d-flex align-center">
                            <v-avatar :color="layer.color" size="40" class="mr-3 flex-shrink-0">
                                <span class="text-white font-weight-bold">{{ index + 1 }}</span>
                            </v-avatar>
                            <div class="flex-grow-1">
                                <div class="d-flex align-center justify-space-between">
                                    <div class="text-subtitle-2 font-weight-bold">{{ layer.name }}</div>
                                    <div class="d-flex align-center ga-2">
                                        <v-chip size="x-small" :color="layer.color" variant="tonal" class="font-weight-bold">
                                            <v-icon start size="x-small">mdi-lightning-bolt</v-icon>
                                            {{ layer.fastTime }}
                                        </v-chip>
                                        <v-icon 
                                            size="small" 
                                            class="d-md-none expand-icon"
                                            :class="{ 'expand-icon-rotated': activeLayer === index }">
                                            mdi-chevron-down
                                        </v-icon>
                                    </div>
                                </div>
                                <div class="text-caption text-grey-darken-1">{{ layer.description }}</div>
                            </div>
                        </div>
                        
                        <!-- Expandable details for mobile only -->
                        <v-expand-transition>
                            <div v-if="activeLayer === index && isMobile" class="layer-details mt-3 pt-3">
                                <div class="d-flex justify-space-between align-center">
                                    <div class="d-flex align-center ga-2">
                                        <v-icon size="small" color="primary">mdi-lightning-bolt</v-icon>
                                        <span class="text-body-2">Rychlé vytvrzení:</span>
                                    </div>
                                    <span class="text-body-2 font-weight-bold text-primary">{{ layer.fastTime }}</span>
                                </div>
                                <div class="d-flex justify-space-between align-center mt-2">
                                    <div class="d-flex align-center ga-2">
                                        <v-icon size="small" color="grey">mdi-clock-outline</v-icon>
                                        <span class="text-body-2">Doba bez urychlení:</span>
                                    </div>
                                    <span class="text-body-2 font-weight-bold text-grey-darken-1">{{ layer.normalTime }}</span>
                                </div>
                            </div>
                        </v-expand-transition>
                    </div>
                </div>
                
                <!-- Total time comparison -->
                <v-card class="mt-6" elevation="2">
                    <v-card-text class="pa-4">
                        <div class="d-flex justify-space-between align-center">
                            <div class="text-center flex-grow-1">
                                <div class="text-caption text-grey-darken-1 mb-1">S narychlením</div>
                                <div class="text-h5 font-weight-bold text-primary">24–48h</div>
                            </div>
                            <v-divider vertical class="mx-4"></v-divider>
                            <div class="text-center flex-grow-1">
                                <div class="text-caption text-grey-darken-1 mb-1">Bez urychlení</div>
                                <div class="text-h5 font-weight-bold text-grey-darken-2">5–7 dní</div>
                            </div>
                        </div>
                    </v-card-text>
                </v-card>
            </v-col>
            
            <!-- 3D Model Column - hidden on mobile -->
            <v-col cols="12" md="7" class="position-relative d-none d-md-block">
                <div ref="threeContainer" class="three-container overflow-visible">
                    <!-- Layer Labels Overlay -->
                    <div class="layer-labels position-absolute overflow-visible">
                        <div v-for="(layer, index) in layers" :key="'label-' + index"
                            class="layer-label overflow-visible"
                            :class="{ 
                                'layer-label-active': activeLayer === index,
                                'layer-label-dimmed': activeLayer !== null && activeLayer !== index
                            }"
                            :style="{ 
                                top: labelPositions[index].y + 'px',
                                zIndex: activeLayer === index ? 100 : (layers.length - index)
                            }"
                            @mouseenter="activeLayer = index"
                            @mouseleave="activeLayer = null">
                            <!-- Connector line with animated dot -->
                            <div class="label-connector" :style="{ width: labelPositions[index].lineWidth + 'px' }">
                                <div class="connector-line" :style="{ background: layer.color, width: '100%' }"></div>
                                <div class="connector-dot" :style="{ background: layer.color, boxShadow: `0 0 10px ${layer.color}` }"></div>
                            </div>
                            <!-- Label card -->
                            <div class="label-card" :style="{ '--layer-color': layer.color }">
                                <div class="label-card-inner">
                                    <div class="layer-number" :style="{ background: layer.color }">{{ index + 1 }}</div>
                                    <div class="label-text">
                                        <div class="layer-name">{{ layer.name }}</div>
                                        <div class="timing-row">
                                            <span class="fast-time">
                                                <v-icon size="12" color="primary">mdi-lightning-bolt</v-icon>
                                                {{ layer.fastTime }}
                                            </span>
                                            <transition name="slide-fade">
                                                <span v-if="activeLayer === index && layer.normalTime" class="normal-time">
                                                    <v-icon size="12">mdi-clock-outline</v-icon>
                                                    {{ layer.normalTime }}
                                                </span>
                                            </transition>
                                        </div>
                                    </div>
                                </div>
                                <!-- Glow effect on hover -->
                                <div class="label-glow" :style="{ background: layer.color }"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, computed } from 'vue';
import * as THREE from 'three';

const threeContainer = ref(null);
const activeLayer = ref(null);
const hasInteracted = ref(false);
const windowWidth = ref(typeof window !== 'undefined' ? window.innerWidth : 1024);

// Check if mobile
const isMobile = computed(() => windowWidth.value < 960);

// Handle window resize for mobile detection
const handleResize = () => {
    windowWidth.value = window.innerWidth;
};

// Handle mouse enter (for desktop)
const handleMouseEnter = (index) => {
    if (!isMobile.value) {
        hasInteracted.value = true;
        activeLayer.value = index;
    }
};

// Handle mouse leave (for desktop)
const handleMouseLeave = () => {
    if (!isMobile.value) {
        activeLayer.value = null;
    }
};

// Toggle layer on click (for mobile)
const toggleLayer = (index) => {
    hasInteracted.value = true;
    activeLayer.value = activeLayer.value === index ? null : index;
};

// Layer data with timing information
const layers = ref([
    { 
        name: 'Finální vrstva', 
        color: '#FF7E47', 
        description: 'Ochranný lak s UV filtrem',
        fastTime: '2h',
        normalTime: '24h'
    },
    { 
        name: 'Epoxidová vrstva', 
        color: '#4CAF50', 
        description: 'Hlavní nosná vrstva 2-3mm',
        fastTime: '4-6h',
        normalTime: '2-3 dny'
    },
    { 
        name: 'Základní nátěr', 
        color: '#2196F3', 
        description: 'Penetrace a adhezní můstek',
        fastTime: '2h',
        normalTime: '12-24h'
    },
    { 
        name: 'Podkladní beton', 
        color: '#757575', 
        description: 'Připravený betonový základ',
        fastTime: 'příprava',
    },
]);

// Label positions - dynamically calculated from 3D layer positions
// Each position has y (pixels from top) and lineWidth (connector length)
const labelPositions = ref([
    { y: 100, lineWidth: 60 },
    { y: 180, lineWidth: 60 },
    { y: 260, lineWidth: 60 },
    { y: 340, lineWidth: 60 }
]);

let scene, camera, renderer, layerMeshes = [], animationId;
let targetRotationY = 0;
let currentRotationY = 0;
let startTime = 0;

// Target label Y positions in 3D space (will be calculated after layer creation)
const layerYPositions = [];

const init = () => {
    if (!threeContainer.value) return;

    const width = threeContainer.value.clientWidth;
    const height = threeContainer.value.clientHeight;

    // Set start time for animation
    startTime = Date.now();

    // Scene
    scene = new THREE.Scene();
    // Transparent background
    scene.background = null;

    // Camera - positioned to show full model without clipping
    camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 1000);
    camera.position.set(5, 4, 5);
    camera.lookAt(0, 0.8, 0);

    // Renderer with transparent background
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setClearColor(0x000000, 0); // Fully transparent
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    threeContainer.value.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 5);

    // Remove shadow casting
    directionalLight.castShadow = false;
    scene.add(directionalLight);

    const backLight = new THREE.DirectionalLight(0xffffff, 0.3);
    backLight.position.set(-5, 5, -5);
    scene.add(backLight);

    // Create 4 floor layers
    const layerColors = [0xFF7E47, 0x4CAF50, 0x2196F3, 0x757575];
    const layerThicknesses = [0.15, 0.4, 0.2, 0.8];
    const layerRoughness = [0.1, 0.3, 0.4, 0.8];
    
    let yPosition = 0;
    
    // Create layers from bottom to top
    for (let i = 3; i >= 0; i--) {
        const geometry = new THREE.BoxGeometry(3, layerThicknesses[i], 3);
        
        // Add beveled edges effect with edge geometry
        const edgesGeometry = new THREE.EdgesGeometry(geometry);
        const edgesMaterial = new THREE.LineBasicMaterial({ 
            color: 0xffffff, 
            transparent: true, 
            opacity: 0.2 
        });
        const edges = new THREE.LineSegments(edgesGeometry, edgesMaterial);
        
        const material = new THREE.MeshStandardMaterial({
            color: layerColors[i],
            metalness: i === 0 ? 0.4 : 0.1,
            roughness: layerRoughness[i],
            transparent: true,
            opacity: 0.95,
        });

        const layer = new THREE.Mesh(geometry, material);
        layer.position.y = yPosition + layerThicknesses[i] / 2;
        layer.castShadow = false;
        layer.receiveShadow = false;
        layer.add(edges);
        
        // Store original positions and index for animation
        layer.userData.originalY = layer.position.y;
        layer.userData.originalX = 0;
        layer.userData.index = 3 - i; // Reverse index for display order
        layer.userData.targetY = layer.position.y;
        layer.userData.targetX = 0;
        layer.userData.targetScale = 1;
        
        layerMeshes.push(layer);
        scene.add(layer);
        
        yPosition += layerThicknesses[i] + 0.15; // Gap between layers
    }
    
    // Reverse array so index 0 is top layer
    layerMeshes.reverse();


    // No ground plane, no shadow

    // Event listeners
    window.addEventListener('resize', onWindowResize);

    // Start animation
    animate();
};

const onWindowResize = () => {
    if (!threeContainer.value || !camera || !renderer) return;
    
    const width = threeContainer.value.clientWidth;
    const height = threeContainer.value.clientHeight;
    
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
};

// Project 3D position to 2D screen coordinates
const projectToScreen = (position) => {
    if (!camera || !threeContainer.value) return { x: 0, y: 0 };
    
    const vector = position.clone();
    vector.project(camera);
    
    const width = threeContainer.value.clientWidth;
    const height = threeContainer.value.clientHeight;
    
    return {
        x: (vector.x * 0.5 + 0.5) * width,
        y: (-vector.y * 0.5 + 0.5) * height
    };
};

const animate = () => {
    animationId = requestAnimationFrame(animate);

    // Use relative time from start
    const elapsedTime = (Date.now() - startTime) * 0.001;

    // Smooth rotation - slow constant rotation
    targetRotationY = elapsedTime * 0.2;
    currentRotationY += (targetRotationY - currentRotationY) * 0.05;

    // Animate layers and update label positions
    layerMeshes.forEach((layer, index) => {
        // Rotate all layers together
        layer.rotation.y = currentRotationY;
        
        const isActive = activeLayer.value === index;
        const hasActiveLayer = activeLayer.value !== null;
        
        if (isActive) {
            // Active layer: slide to the right (toward labels) and lift up
            layer.userData.targetX = 0.8;
            layer.userData.targetY = layer.userData.originalY + 0.3;
            layer.userData.targetScale = 1.05;
            layer.material.emissive = new THREE.Color(layer.material.color);
            layer.material.emissiveIntensity = 0.3;
            layer.material.opacity = 1;
        } else if (hasActiveLayer) {
            // Other layers when one is active: move apart to show separation
            const activeIndex = activeLayer.value;
            if (index < activeIndex) {
                // Layers above active: move up
                layer.userData.targetY = layer.userData.originalY + 0.4;
            } else {
                // Layers below active: move down
                layer.userData.targetY = layer.userData.originalY - 0.4;
            }
            layer.userData.targetX = 0;
            layer.userData.targetScale = 0.98;
            layer.material.emissiveIntensity = 0;
            layer.material.opacity = 0.5;
        } else {
            // No active layer: return to original positions
            layer.userData.targetY = layer.userData.originalY;
            layer.userData.targetX = 0;
            layer.userData.targetScale = 1;
            layer.material.emissiveIntensity = 0;
            layer.material.opacity = 0.95;
        }
        
        // Smooth transitions with easing
        const ease = 0.08;
        layer.position.y += (layer.userData.targetY - layer.position.y) * ease;
        layer.position.x += (layer.userData.targetX - layer.position.x) * ease;
        
        // Scale animation
        const currentScale = layer.scale.x;
        const targetScale = layer.userData.targetScale;
        const newScale = currentScale + (targetScale - currentScale) * ease;
        layer.scale.set(newScale, newScale, newScale);
        
        // Subtle floating animation (reduced when there's an active layer)
        const floatAmount = hasActiveLayer ? 0.005 : 0.02;
        const float = Math.sin(elapsedTime * 0.5 + index * 0.5) * floatAmount;
        layer.position.y += float;
        
        // Update label position to point exactly at the layer's center
        const layerCenter = new THREE.Vector3(
            layer.position.x,
            layer.position.y,
            layer.position.z
        );
        
        const screenPos = projectToScreen(layerCenter);
        const containerWidth = threeContainer.value?.clientWidth || 800;
        
        // Calculate line width from layer center to label area (right side)
        const labelAreaX = containerWidth - 200; // Labels are 200px from right
        const lineWidth = Math.max(20, labelAreaX - screenPos.x);
        
        // Smooth the position update
        const currentY = labelPositions.value[index].y;
        const targetY = screenPos.y;
        labelPositions.value[index] = {
            y: currentY + (targetY - currentY) * 0.15,
            lineWidth: lineWidth
        };
    });

    renderer.render(scene, camera);
};

// Watch for active layer changes
watch(activeLayer, (newVal) => {
    // Animation is handled in the animate loop
});

const cleanup = () => {
    if (animationId) {
        cancelAnimationFrame(animationId);
    }
    
    window.removeEventListener('resize', onWindowResize);

    if (renderer) {
        renderer.dispose();
        if (threeContainer.value && renderer.domElement) {
            threeContainer.value.removeChild(renderer.domElement);
        }
    }

    if (scene) {
        scene.traverse((object) => {
            if (object.geometry) object.geometry.dispose();
            if (object.material) {
                if (Array.isArray(object.material)) {
                    object.material.forEach(m => m.dispose());
                } else {
                    object.material.dispose();
                }
            }
        });
    }
    
    layerMeshes = [];
};

onMounted(() => {
    window.addEventListener('resize', handleResize);
    init();
});

onBeforeUnmount(() => {
    window.removeEventListener('resize', handleResize);
    cleanup();
});
</script>

<style scoped>
.three-container {
    width: 100%;
    height: 600px;
    position: relative;
    background: transparent;
}

.layer-item {
    border: 2px solid transparent;
    cursor: pointer;
    transition: all 0.3s ease;
    background: rgba(0, 0, 0, 0.02);
}

.layer-item:hover,
.layer-item-active {
    border-color: rgba(var(--v-theme-primary), 0.3);
    background: rgba(var(--v-theme-primary), 0.05);
}

.layer-details {
    border-top: 1px solid rgba(var(--v-theme-primary), 0.2);
}

.expand-icon {
    transition: transform 0.3s ease;
}

.expand-icon-rotated {
    transform: rotate(180deg);
}

/* Hint animation for first item */
.hint-icon {
    animation: hint-bounce 2s ease-in-out infinite;
}

@keyframes hint-bounce {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-3px); }
}

.layer-item-hint {
    animation: hint-pulse 2s ease-in-out infinite;
    border-color: rgba(var(--v-theme-primary), 0.3);
}

@keyframes hint-pulse {
    0%, 100% { 
        box-shadow: 0 0 0 0 rgba(var(--v-theme-primary), 0.4);
    }
    50% { 
        box-shadow: 0 0 0 8px rgba(var(--v-theme-primary), 0);
    }
}

.layer-labels {
    right: 0;
    top: 0;
    bottom: 0;
    width: 240px;
    pointer-events: none;
}

.layer-label {
    position: absolute;
    right: 0;
    display: flex;
    align-items: center;
    transform: translateY(-50%);
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    pointer-events: auto;
    cursor: pointer;
    padding: 8px 0;
    opacity: 0;
    visibility: hidden;
}

.layer-label-active {
    opacity: 1;
    visibility: visible;
    transform: translateY(-50%) translateX(-15px);
}

.layer-label-dimmed {
    opacity: 0;
    visibility: hidden;
    transform: translateY(-50%) scale(0.95);
}

/* Connector line and dot */
.label-connector {
    display: flex;
    align-items: center;
    margin-right: 8px;
    position: relative;
    min-width: 40px;
    transition: width 0.1s ease-out;
}

.connector-line {
    height: 2px;
    opacity: 0.4;
    transition: opacity 0.4s ease, box-shadow 0.4s ease;
    border-radius: 1px;
}

.layer-label-active .connector-line {
    opacity: 1;
    box-shadow: 0 0 8px currentColor;
}

.connector-dot {
    position: absolute;
    left: 0;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    transform: translateX(-50%);
    opacity: 0;
    transition: all 0.4s ease;
}

.layer-label-active .connector-dot {
    opacity: 1;
    animation: pulse 1.5s infinite;
}

@keyframes pulse {
    0%, 100% { transform: translateX(-50%) scale(1); opacity: 1; }
    50% { transform: translateX(-50%) scale(1.5); opacity: 0.5; }
}

/* Label card */
.label-card {
    position: relative;
    background: rgba(30, 30, 30, 0.95);
    border: 1px solid rgba(255, 255, 255, 0.1);
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
}

.layer-label:hover .label-card,
.layer-label-active .label-card {
    border-color: var(--layer-color);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4), 0 0 20px color-mix(in srgb, var(--layer-color) 30%, transparent);
}

.label-card-inner {
    display: flex;
    align-items: center;
    padding: 8px 12px;
    gap: 8px;
    position: relative;
    z-index: 1;
}

.layer-number {
    width: 24px;
    height: 24px;
    border-radius: 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 12px;
    color: white;
    flex-shrink: 0;
    transition: all 0.3s ease;
}

.layer-label-active .layer-number {
    transform: scale(1.1);
}

.label-text {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
}

.layer-name {
    font-size: 13px;
    font-weight: 600;
    color: white;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    max-width: 150px;
}

.timing-row {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 11px;
    flex-wrap: wrap;
}

.fast-time {
    display: flex;
    align-items: center;
    gap: 2px;
    color: rgb(var(--v-theme-primary));
    font-weight: 600;
    background: rgba(var(--v-theme-primary), 0.15);
    padding: 2px 5px;
    border-radius: 4px;
    font-size: 10px;
    white-space: nowrap;
}

.normal-time {
    display: flex;
    align-items: center;
    gap: 2px;
    color: rgba(255, 255, 255, 0.6);
    font-weight: 500;
    font-size: 10px;
    white-space: nowrap;
}

/* Glow effect */
.label-glow {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    opacity: 0;
    filter: blur(20px);
    transition: opacity 0.4s ease;
    z-index: 0;
}

.layer-label-active .label-glow {
    opacity: 0.15;
}

/* Slide fade transition */
.slide-fade-enter-active {
    transition: all 0.3s ease-out;
}

.slide-fade-leave-active {
    transition: all 0.2s ease-in;
}

.slide-fade-enter-from {
    opacity: 0;
    transform: translateX(-10px);
}

.slide-fade-leave-to {
    opacity: 0;
    transform: translateX(10px);
}

/* Primary lighten background for card */
.bg-primary-lighten-5 {
    background: rgba(var(--v-theme-primary), 0.08) !important;
}

@media (max-width: 960px) {
    .three-container {
        height: 400px;
        margin-top: 32px;
    }
    
    .layer-labels {
        display: none;
    }
    
    .layer-item {
        background: rgba(0, 0, 0, 0.03);
    }
    
    .layer-item-active {
        background: rgba(var(--v-theme-primary), 0.08);
        border-color: rgba(var(--v-theme-primary), 0.4);
    }
}
</style>