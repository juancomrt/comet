import { defineStore } from 'pinia'

export const useCharacterStore = defineStore('character', {
  state: () => ({
    equipped: {
      shirt: true,
      jeans: true,
      shoes: true,
      jacket: true,
      cap: false
    },
    colors: {
      shirt: '#ffffff',
      jeans: '#ffffff',
      shoes: '#ffffff',
      jacket: '#ffffff',
      cap: '#ffffff'
    }
  }),
  actions: {
    toggleItem(item) {
      this.equipped[item] = !this.equipped[item]
    },
    equip(item) {
      this.equipped[item] = true
    },
    unequip(item) {
      this.equipped[item] = false
    },
    setColor(item, color) {
      if (this.colors[item] !== undefined) {
        this.colors[item] = color
      }
    }
  },
  persist: true // ✅ persistencia habilitada
})