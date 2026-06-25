class Label {
  constructor(gallery) {
    this.gallery = gallery

    this.overlayElement = null
    this.leftIndexElement = null
    this.wordElement = null
    this.chipElement = null
    
    // Referências atualizadas para os novos campos da tabela
    this.roleValueElement = null
    this.stackValueElement = null
    this.linkedinValueElement = null
    this.githubValueElement = null
    
    // Nova referência para o link do Linktree na página da equipe
    this.linktreeContainerElement = null
    
    this.activePlaneIndex = -1
  }

  createElement() {
    const element = document.createElement('section')
    element.className = 'plane-label-overlay'
    element.setAttribute('aria-live', 'polite')
    
    element.innerHTML = `
      <div class="plane-label-card plane-label-overlay__left" style="padding: 2rem; display: flex; flex-direction: column; justify-content: center; gap: 0.5rem;">
        <p class="plane-label-overlay__index" aria-hidden="true" style="margin: 0; font-size: 1rem; opacity: 0.6;"></p>
        <h2 class="plane-label-card__word" style="margin: 0; font-size: 2rem; font-weight: bold; line-height: 1.2;"></h2>
        <span class="plane-label-overlay__chip" style="border-radius: 50%; width: 12px; height: 12px; display: inline-block; margin-top: 0.5rem;"></span>
        <div class="plane-label-overlay__linktree" style="display: none; margin-top: 1rem;"></div>
      </div>
      <article class="plane-label-card plane-label-overlay__right">
        <dl class="plane-label-card__specs">
          <div class="plane-label-card__row">
            <dt>Cargo</dt>
            <dd class="plane-label-card__value plane-label-card__value--role"></dd>
          </div>
          <div class="plane-label-card__row">
            <dt>Atuação</dt>
            <dd class="plane-label-card__value plane-label-card__value--stack"></dd>
          </div>
          <div class="plane-label-card__row">
            <div style="display: flex; gap: 1rem; width: 100%;">
              <div style="flex: 1;">
                <dt>LinkedIn</dt>
                <dd class="plane-label-card__value plane-label-card__value--linkedin" style="margin-top: 0.3rem;"></dd>
              </div>
              <div style="flex: 1;">
                <dt>Portfólio</dt>
                <dd class="plane-label-card__value plane-label-card__value--github" style="margin-top: 0.3rem;"></dd>
              </div>
            </div>
          </div>
        </dl>
      </article>
    `

    return {
      element,
      leftIndexElement: element.querySelector('.plane-label-overlay__index'),
      wordElement: element.querySelector('.plane-label-card__word'),
      chipElement: element.querySelector('.plane-label-overlay__chip'),
      roleValueElement: element.querySelector('.plane-label-card__value--role'),
      stackValueElement: element.querySelector('.plane-label-card__value--stack'),
      linkedinValueElement: element.querySelector('.plane-label-card__value--linkedin'),
      githubValueElement: element.querySelector('.plane-label-card__value--github'),
      linktreeContainerElement: element.querySelector('.plane-label-overlay__linktree'),
    }
  }

  init() {
    if (this.overlayElement) return

    const {
      element,
      leftIndexElement,
      wordElement,
      chipElement,
      roleValueElement,
      stackValueElement,
      linkedinValueElement,
      githubValueElement,
      linktreeContainerElement,
    } = this.createElement()

    this.overlayElement = element
    this.leftIndexElement = leftIndexElement
    this.wordElement = wordElement
    this.chipElement = chipElement
    this.roleValueElement = roleValueElement
    this.stackValueElement = stackValueElement
    this.linkedinValueElement = linkedinValueElement
    this.githubValueElement = githubValueElement
    this.linktreeContainerElement = linktreeContainerElement
    this.overlayElement.style.opacity = '0'

    document.body.append(this.overlayElement)
  }

  getTargetPlaneIndex(cameraZ) {
    const blendData = this.gallery.getPlaneBlendData(cameraZ)
    if (!blendData) return -1
    return blendData.blend >= 0.5 ? blendData.nextPlaneIndex : blendData.currentPlaneIndex
  }

  applyPlaneContent(planeIndex) {
    const plane = this.gallery.planes[planeIndex]
    if (!plane || this.activePlaneIndex === planeIndex) return

    const labelData = plane.userData.label || {}
    const totalPlanes = this.gallery.planes.length
    
    const rawPlaneData = this.gallery.planeConfig[planeIndex] || {}
    const linkedinUrl = rawPlaneData.linkedinUrl || 'https://linkedin.com'
    const githubUrl = rawPlaneData.githubUrl || 'https://github.com'
    
    const cardLeftElement = this.overlayElement.querySelector('.plane-label-overlay__left')
    const cardRightElement = this.overlayElement.querySelector('.plane-label-overlay__right')
    
    this.leftIndexElement.textContent = String(planeIndex + 1).padStart(2, '0')
    this.wordElement.textContent = labelData.word || 'Desenvolvedor'
    this.chipElement.style.backgroundColor = plane.userData.accentColor || '#3c72c6'
    
    if (planeIndex === totalPlanes - 1) {
      if (cardRightElement) cardRightElement.style.display = 'none' 
      this.chipElement.style.display = 'none'                      
      
      if (this.linktreeContainerElement) {
        this.linktreeContainerElement.style.display = 'block'
        this.linktreeContainerElement.innerHTML = `
          <a href="https://linktr.ee/echovison1" target="_blank" 
             style="display: inline-block; padding: 0.6rem 1.2rem; background: rgba(255,255,255,0.15); 
             border: 1px solid rgba(255,255,255,0.25); border-radius: 8px; color: ${labelData.color || '#000000'}; 
             text-decoration: none; font-weight: 500; font-size: 0.9rem; transition: background 0.2s;"
             onmouseover="this.style.background='rgba(255,255,255,0.3)'"
             onmouseout="this.style.background='rgba(255,255,255,0.15)'">
             Conecte-se Conosco (Linktree) ↗
          </a>
        `
      }
    } else {
      if (cardRightElement) cardRightElement.style.display = 'grid'
      if (cardLeftElement) cardLeftElement.style.display = 'flex'
      this.chipElement.style.display = 'inline-block'
      if (this.linktreeContainerElement) this.linktreeContainerElement.style.display = 'none'
      
      this.roleValueElement.textContent = labelData.pms || 'Desenvolvedor'
      this.stackValueElement.textContent = rawPlaneData.atuacao || 'Desenvolvedor'
      
      this.linkedinValueElement.innerHTML = `
        <a href="${linkedinUrl}" target="_blank" 
           style="display: inline-block; width: 100%; text-align: center; padding: 0.5rem; 
           background: #004182; color: #ffffff; border-radius: 6px; text-decoration: none; 
           font-weight: 500; font-size: 0.85rem; border: 1px solid rgba(255,255,255,0.1);
           transition: opacity 0.2s;"
           onmouseover="this.style.opacity='0.85'"
           onmouseout="this.style.opacity='1'">
           LinkedIn ↗
        </a>`
      
      this.githubValueElement.innerHTML = `
        <a href="${githubUrl}" target="_blank" 
           style="display: inline-block; width: 100%; text-align: center; padding: 0.5rem; 
           background: #6f42c1; color: #ffffff; border-radius: 6px; text-decoration: none; 
           font-weight: 500; font-size: 0.85rem; border: 1px solid rgba(255,255,255,0.1);
           transition: opacity 0.2s;"
           onmouseover="this.style.opacity='0.85'"
           onmouseout="this.style.opacity='1'">
           GitHub ↗
        </a>`
    }
    
    this.overlayElement.style.color = labelData.color || ''
    
    const frameColor = labelData.color || '#ffffff'
    const frameElements = document.querySelectorAll(
      '.frame__title, .frame__title a, .frame__back, .frame__archive, .frame__tags, .frame__tags a, .frame__credit, .frame__credit p'
    )
    
    frameElements.forEach((el) => {
      el.style.color = frameColor
      el.style.borderColor = frameColor
    })

    this.activePlaneIndex = planeIndex
  }

  resize() {}

  update(camera = null) {
    if (!camera || !this.overlayElement) return

    const targetPlaneIndex = this.getTargetPlaneIndex(camera.position.z)
    if (targetPlaneIndex < 0) {
      this.overlayElement.style.opacity = '0'
      return
    }

    this.applyPlaneContent(targetPlaneIndex)
    this.overlayElement.style.opacity = '1'
  }

  render() {}

  dispose() {
    this.overlayElement?.remove()
    this.overlayElement = null
    this.leftIndexElement = null
    this.wordElement = null
    this.chipElement = null
    this.roleValueElement = null
    this.stackValueElement = null
    this.linkedinValueElement = null
    this.githubValueElement = null
    this.linktreeContainerElement = null
    this.activePlaneIndex = -1
  }
}

export { Label }