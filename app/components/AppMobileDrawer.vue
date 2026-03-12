<template>
    <v-navigation-drawer v-model="drawer" location="right" temporary :width="280" scrim class="mobile-drawer"
        aria-label="mobile navigation">
        <v-container class="pa-0 d-flex flex-column h-100">
            <!-- Header -->
            <div class="drawer-header pa-4 d-flex align-center justify-space-between">
                <h3 class="text-h6 text-text font-weight-bold">Menu</h3>
                <div class="d-flex align-center ga-1">
                    <v-btn @click="toggleTheme" variant="text" color="primary" icon size="small"
                        :aria-label="isDark ? 'Přepnout na světlý režim' : 'Přepnout na tmavý režim'">
                        <v-icon size="20">
                            {{ isDark ? 'mdi-weather-sunny' : 'mdi-weather-night' }}
                        </v-icon>
                    </v-btn>
                    <v-btn icon variant="text" color="text" @click="drawer = false" aria-label="zavřít menu"
                        size="small">
                        <v-icon size="20">mdi-close</v-icon>
                    </v-btn>
                </div>
            </div>

            <v-divider />

            <!-- Navigation items -->
            <div class="flex-grow-1 overflow-y-auto">
                <v-list density="comfortable" class="py-2">
                    <v-list-item v-for="(item, index) in navigationItems" :key="item.text" link
                        :class="['mobile-menu-item', { 'active': isActive(item) }]"
                        @click="(e) => onNavItemClick(e, item)"
                        :style="{ '--item-delay': `${index * 50}ms` }">
                        <template #prepend>
                            <v-icon :color="isActive(item) ? 'primary' : 'text'" size="20" class="mr-3">
                                {{ getMenuIcon(index) }}
                            </v-icon>
                        </template>
                        <v-list-item-title
                            :class="['text-subtitle-1', isActive(item) ? 'text-primary font-weight-bold' : 'text-text']">
                            {{ item.text }}
                        </v-list-item-title>
                        <template #append v-if="isActive(item)">
                            <v-icon color="primary" size="20">mdi-chevron-right</v-icon>
                        </template>
                    </v-list-item>
                </v-list>
            </div>

            <!-- Social links footer -->
            <div class="drawer-footer pa-4">
                <p class="text-caption text-center mb-2 text-medium-emphasis">Sledujte nás</p>
                <div class="d-flex align-center justify-center ga-2">
                    <v-btn icon size="x-small" variant="flat" color="primary" href="https://www.facebook.com/profile.php?id=61584727235896#"
                        target="_blank" rel="noopener" aria-label="Facebook">
                        <v-icon size="18">mdi-facebook</v-icon>
                    </v-btn>
                    <v-btn icon size="x-small" variant="flat" color="primary" href="https://www.instagram.com/podlahyswifty/"
                        target="_blank" rel="noopener" aria-label="Instagram">
                        <v-icon size="18">mdi-instagram</v-icon>
                    </v-btn>
                    <v-btn icon size="x-small" variant="flat" color="primary"
                        href="https://www.linkedin.com/company/podlahy-swifty/" target="_blank" rel="noopener"
                        aria-label="LinkedIn">
                        <v-icon size="18">mdi-linkedin</v-icon>
                    </v-btn>
                </div>
            </div>
        </v-container>
    </v-navigation-drawer>
</template>

<script setup lang="ts">
import { useThemeToggle } from '~/composables/useThemeToggle'

const { navigationItems, drawer, isActive, onNavItemClick } = useNavigation()
const { isDark, toggleTheme } = useThemeToggle()

const MENU_ICONS = [
  'mdi-briefcase-outline',
  'mdi-star-circle-outline',
  'mdi-layers-outline',
  'mdi-information-outline',
  'mdi-list-status',
  'mdi-email-outline',
]

function getMenuIcon(index: number): string {
  return MENU_ICONS[index] ?? 'mdi-circle-medium'
}
</script>
