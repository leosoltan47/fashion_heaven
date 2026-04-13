import { Controller } from "@hotwired/stimulus"

// Product Grid Controller
export class ProductGridController extends Controller {
    connect() {
        this.setupIntersectionObserver()
        this.setupResizeObserver()
    }

    setupIntersectionObserver() {
        const options = {
            root: null,
            rootMargin: '50px',
            threshold: 0.1
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target
                    img.src = img.dataset.src
                    img.onload = () => {
                        img.classList.remove('opacity-0')
                    }
                    observer.unobserve(img)
                }
            })
        }, options)

        this.element.querySelectorAll('img[data-src]').forEach(img => {
            img.classList.add('opacity-0')
            observer.observe(img)
        })
    }

    setupResizeObserver() {
        const ro = new ResizeObserver(entries => {
            this.updateLayout()
        })
        ro.observe(this.element)
    }

    updateLayout() {
        const width = window.innerWidth
        const tiles = this.element.querySelectorAll('[data-controller="product-tile"]')
        
        tiles.forEach(tile => {
            // Update layout based on screen size
            if (width < 640) { // mobile
                tile.classList.add('mobile-view')
            } else {
                tile.classList.remove('mobile-view')
            }
        })
    }
}

// Product Tile Controller
export class ProductTileController extends Controller {
    static targets = ["image", "colorContainer", "scrollIndicator", "price", "quickAdd"]
    static values = { 
        id: Number,
        priceRange: String,
        currentColor: String
    }

    connect() {
        this.setupScrollObserver()
        this.setupColorVariants()
    }

    setupScrollObserver() {
        const container = this.colorContainerTarget
        const indicator = this.scrollIndicatorTarget

        const observer = new IntersectionObserver(
            ([entry]) => {
                indicator.classList.toggle('opacity-0', entry.isIntersecting)
            },
            { threshold: 1.0 }
        )

        observer.observe(container.lastElementChild)
    }

    setupColorVariants() {
        this.currentColorValue = this.element.querySelector('[data-color]').dataset.color
        this.updateColorSelection()
    }

    async quickAdd(event) {
        event.preventDefault()
        const button = event.currentTarget
        button.disabled = true
        
        try {
            const response = await fetch('/api/cart/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    productId: this.idValue,
                    color: this.currentColorValue
                })
            })

            if (!response.ok) throw new Error('Failed to add to cart')
            
            // Show success message
            button.textContent = 'Added!'
            setTimeout(() => {
                button.textContent = 'Quick Add'
                button.disabled = false
            }, 2000)

        } catch (error) {
            console.error('Error adding to cart:', error)
            button.textContent = 'Error'
            button.disabled = false
        }
    }

    selectColor(event) {
        const colorButton = event.currentTarget
        this.currentColorValue = colorButton.dataset.color
        
        // Update UI
        this.updateColorSelection()
        
        // Update product image
        this.imageTarget.src = `${this.imageTarget.dataset.baseUrl}/${this.currentColorValue}.jpg`
    }

    updateColorSelection() {
        this.colorContainerTarget.querySelectorAll('[data-color]').forEach(button => {
            const isSelected = button.dataset.color === this.currentColorValue
            button.classList.toggle('ring-2', isSelected)
            button.classList.toggle('ring-offset-2', isSelected)
        })
    }
}

// Wishlist Controller
export class WishlistController extends Controller {
    static targets = ["icon"]

    async toggle(event) {
        event.preventDefault()
        const button = event.currentTarget
        button.disabled = true

        try {
            const response = await fetch('/api/wishlist/toggle', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    productId: this.element.dataset.productTileIdValue
                })
            })

            if (!response.ok) throw new Error('Failed to toggle wishlist')

            const { isWishlisted } = await response.json()
            this.updateWishlistUI(isWishlisted)

        } catch (error) {
            console.error('Error toggling wishlist:', error)
        } finally {
            button.disabled = false
        }
    }

    updateWishlistUI(isWishlisted) {
        const icon = this.iconTarget
        icon.classList.toggle('fill-current', isWishlisted)
        icon.classList.toggle('text-red-500', isWishlisted)
    }
} 