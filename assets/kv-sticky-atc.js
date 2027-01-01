if (!customElements.get('kv-sticky-atc')) {
  class KvStickyAtc extends HTMLElement {
    connectedCallback() {
      this.form = this.querySelector('[data-form]');
      this.variantInput = this.querySelector('[data-variant]');
      this.submitButton = this.querySelector('[data-submit]');
      this.priceEl = this.querySelector('[data-price]');
      this.statusEl = this.querySelector('[data-status]');
      this.defaultLabel = this.submitButton ? this.submitButton.textContent.trim() : '';

      const target = document.querySelector(this.dataset.watch || 'product-form');
      if (target && 'IntersectionObserver' in window) {
        this.observer = new IntersectionObserver(([entry]) => {
          this.hidden = entry.isIntersecting || entry.boundingClientRect.top > 0;
        });
        this.observer.observe(target);
      } else {
        this.onScroll = () => { this.hidden = window.scrollY < 600; };
        window.addEventListener('scroll', this.onScroll, { passive: true });
        this.onScroll();
      }

      if (this.variantInput && this.variantInput.tagName === 'SELECT') {
        this.variantInput.addEventListener('change', () => this.onVariantChange());
      }
      this.form.addEventListener('submit', (event) => this.onSubmit(event));
    }

    disconnectedCallback() {
      if (this.observer) this.observer.disconnect();
      if (this.onScroll) window.removeEventListener('scroll', this.onScroll);
    }

    onVariantChange() {
      const option = this.variantInput.selectedOptions[0];
      if (option && option.dataset.price) this.priceEl.textContent = option.dataset.price;
    }

    async onSubmit(event) {
      event.preventDefault();
      this.submitButton.disabled = true;
      this.statusEl.textContent = '';
      try {
        const response = await fetch(`${window.Shopify?.routes?.root || '/'}cart/add.js`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ items: [{ id: Number(this.variantInput.value), quantity: 1 }] })
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.description || 'Could not add to cart');
        this.statusEl.textContent = 'Added to cart';
        document.dispatchEvent(new CustomEvent('kv:cart-updated', { detail: data }));
      } catch (error) {
        this.statusEl.textContent = error.message;
      } finally {
        this.submitButton.disabled = false;
      }
    }
  }
  customElements.define('kv-sticky-atc', KvStickyAtc);
}
