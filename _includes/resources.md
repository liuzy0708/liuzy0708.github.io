<section id="resources" class="content-section">
  <div class="section-head">
    <h2 class="section-title"><i class="fa-solid fa-cubes section-icon"></i>Open-Source Resources</h2>
  </div>

  <div class="resource-grid">
    {% for item in site.data.resources.main %}
    {% if item.hidden %}{% continue %}{% endif %}
    <article class="resource-card">
      <div class="resource-thumb">
        <img class="is-zoomable" src="{{ item.image }}" alt="{{ item.title | escape }}" loading="lazy" />
        <span class="venue-badge{% if item.category == 'toolkit' %} badge-toolkit{% else %} badge-dataset{% endif %}">{{ item.conference_short }}</span>
      </div>
      <div class="resource-body">
        <h3 class="resource-title">
          {% if item.page %}
          <a href="{{ item.page }}" target="_blank" rel="noopener">{{ item.title }}</a>
          {% elsif item.code %}
          <a href="{{ item.code }}" target="_blank" rel="noopener">{{ item.title }}</a>
          {% elsif item.pdf %}
          <a href="{{ item.pdf }}" target="_blank" rel="noopener">{{ item.title }}</a>
          {% else %}
          <span>{{ item.title }}</span>
          {% endif %}
        </h3>
        <p class="resource-authors">{{ item.authors }}</p>
        <div class="resource-meta">
          <div class="platform-icons" aria-label="Hosted platforms">
            {% for plat in item.platforms %}
              {% if plat == 'github' %}
              <span class="platform-icon" title="GitHub" aria-label="GitHub"><i class="fa-brands fa-github"></i></span>
              {% elsif plat == 'huggingface' %}
              <span class="platform-icon platform-hf" title="Hugging Face" aria-label="Hugging Face">
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" fill="#FFD21E"/>
                  <circle cx="8.7" cy="10.2" r="1.25" fill="#1F2330"/>
                  <circle cx="15.3" cy="10.2" r="1.25" fill="#1F2330"/>
                  <path d="M8.5 14.2c1 1.6 2.2 2.2 3.5 2.2s2.5-.6 3.5-2.2" fill="none" stroke="#1F2330" stroke-width="1.5" stroke-linecap="round"/>
                  <circle cx="6.8" cy="12.3" r="1.1" fill="#FF9D0B" opacity="0.75"/>
                  <circle cx="17.2" cy="12.3" r="1.1" fill="#FF9D0B" opacity="0.75"/>
                </svg>
              </span>
              {% elsif plat == 'mendeley' %}
              <span class="platform-icon" title="Mendeley Data" aria-label="Mendeley Data"><i class="ai ai-mendeley"></i></span>
              {% elsif plat == 'ieee' %}
              <span class="platform-icon" title="IEEE DataPort" aria-label="IEEE DataPort"><i class="ai ai-ieee"></i></span>
              {% endif %}
            {% endfor %}
          </div>
          {% if item.year %}
          <span class="resource-year">{{ item.year }}</span>
          {% endif %}
          {% if item.notes %}
          <span class="meta-pill pill-type">{{ item.notes }}</span>
          {% endif %}
        </div>
        <div class="pub-actions">
          {% if item.pdf %}
          <a class="action-btn" href="{{ item.pdf }}" target="_blank" rel="noopener"><i class="fa-regular fa-file-pdf"></i> Paper</a>
          {% endif %}
          {% if item.page %}
          <a class="action-btn" href="{{ item.page }}" target="_blank" rel="noopener"><i class="fa-solid fa-globe"></i> Project</a>
          {% endif %}
          {% if item.code %}
          <a class="action-btn" href="{{ item.code }}" target="_blank" rel="noopener"><i class="fa-solid fa-database"></i> Code / Data</a>
          {% endif %}
        </div>
      </div>
    </article>
    {% endfor %}
  </div>
</section>
