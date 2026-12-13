<section id="publications" class="content-section">
  <div class="section-head">
    <div>
      <h2 class="section-title"><i class="fa-solid fa-book-open section-icon"></i>Main Publications</h2>
      <p class="section-caption">
        <code>#</code> denotes equal contribution · Full list on
        <a href="{{ site.google_scholar }}" target="_blank" rel="noopener">Google Scholar</a> &amp;
        <a href="{{ site.dblp }}" target="_blank" rel="noopener">DBLP</a>
      </p>
    </div>
  </div>

  <div class="pub-toolbar">
    <div class="filter-pills" role="tablist" aria-label="Filter publications by topic">
      <button type="button" class="filter-pill is-active" data-pub-filter="all">All</button>
      <button type="button" class="filter-pill" data-pub-filter="selected"><i class="fa-solid fa-star"></i> Selected</button>
      <button type="button" class="filter-pill" data-pub-filter="control">Safety Control &amp; Embodied AI</button>
      <button type="button" class="filter-pill" data-pub-filter="rtsa">Safety Assessment &amp; Online Learning</button>
      <button type="button" class="filter-pill" data-pub-filter="fault">Fault Diagnosis</button>
      <button type="button" class="filter-pill" data-pub-filter="survey">Surveys &amp; Benchmarks</button>
    </div>

    <div class="pub-search-box">
      <i class="fa-solid fa-magnifying-glass"></i>
      <input type="search" id="pubSearchInput" placeholder="Search title, venue, author..." aria-label="Search publications" />
    </div>
  </div>

  <div class="pub-group" data-pub-group="preprint">
    <h3 class="pub-group-title">
      <span>Preprints</span>
      <span class="group-line"></span>
    </h3>
    <ol class="pub-list">
      {% for link in site.data.publications.Preprint %}
      <li class="pub-item"
          data-topics="{{ link.topics | join: ',' }}"
          data-selected="{{ link.selected | default: false }}"
          data-gs-id="{{ link.gs_id }}"
          data-pub-type="misc"
          data-title="{{ link.title | escape }}"
          data-authors="{{ link.authors | strip_html | escape }}"
          data-venue="{{ link.conference | escape }}"
          data-year="{{ link.year | default: '2026' }}"
          data-others="{{ link.others | escape }}">
        <div class="pub-main">
          <div class="pub-thumb">
            {% if link.image contains '.mp4' %}
            <video class="pub-media" src="{{ link.image }}"{% if link.poster %} poster="{{ link.poster }}"{% endif %} preload="auto" autoplay muted loop playsinline></video>
            {% else %}
            <img class="pub-media is-zoomable" src="{{ link.image }}" alt="{{ link.title | escape }}" loading="lazy" />
            {% endif %}
            <span class="venue-badge badge-preprint">{{ link.conference_short }}</span>
          </div>
          <div class="pub-info">
            <div class="pub-title">
              {% if link.pdf %}
              <a href="{{ link.pdf }}" target="_blank" rel="noopener">{{ link.title }}</a>
              {% elsif link.page %}
              <a href="{{ link.page }}" target="_blank" rel="noopener">{{ link.title }}</a>
              {% else %}
              <span>{{ link.title }}</span>
              {% endif %}
            </div>
            <div class="pub-authors">{{ link.authors }}</div>
            <div class="pub-venue">
              <em>{{ link.conference }}</em>{% if link.others %} <span class="pub-others">· {{ link.others }}</span>{% endif %}
            </div>
            <div class="pub-tags">
              {% if link.notes %}
                {% assign note_items = link.notes | split: "," %}
                {% for note in note_items %}
                  {% assign clean_note = note | strip %}
                  {% if clean_note != "" %}
                  <span class="meta-pill{% if clean_note contains 'CCF-A' or clean_note contains 'CAA-A+' %} pill-top{% elsif clean_note contains 'Best Paper' or clean_note contains 'Nomination' %} pill-award{% elsif clean_note contains 'Survey' or clean_note contains 'Data Article' %} pill-type{% endif %}">{{ clean_note }}</span>
                  {% endif %}
                {% endfor %}
              {% endif %}
              {% if link.gs_id %}
              <span class="meta-pill pill-cite is-empty" data-cite-for="{{ link.gs_id }}"></span>
              {% endif %}
            </div>
            <div class="pub-actions">
              {% if link.pdf %}
              <a class="action-btn" href="{{ link.pdf }}" target="_blank" rel="noopener"><i class="fa-regular fa-file-pdf"></i> PDF</a>
              {% endif %}
              {% if link.page %}
              <a class="action-btn" href="{{ link.page }}" target="_blank" rel="noopener"><i class="fa-solid fa-globe"></i> Project</a>
              {% endif %}
              {% if link.code %}
              <a class="action-btn" href="{{ link.code }}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Code</a>
              {% endif %}
              <button type="button" class="action-btn bibtex-toggle"><i class="fa-solid fa-quote-right"></i> BibTeX</button>
            </div>
          </div>
        </div>
        <div class="bibtex-drawer" hidden>
          <div class="bibtex-drawer-head">
            <span>BibTeX</span>
            <button type="button" class="bibtex-copy-btn"><i class="fa-regular fa-copy"></i> Copy</button>
          </div>
          <pre class="bibtex-code"></pre>
        </div>
      </li>
      {% endfor %}
    </ol>
  </div>

  <div class="pub-group" data-pub-group="journal">
    <h3 class="pub-group-title">
      <span>Journal &amp; Conference Papers</span>
      <span class="group-line"></span>
    </h3>
    <ol class="pub-list">
      {% for link in site.data.publications.Journal %}
      <li class="pub-item"
          data-topics="{{ link.topics | join: ',' }}"
          data-selected="{{ link.selected | default: false }}"
          data-gs-id="{{ link.gs_id }}"
          data-pub-type="article"
          data-title="{{ link.title | escape }}"
          data-authors="{{ link.authors | strip_html | escape }}"
          data-venue="{{ link.conference | escape }}"
          data-year="{{ link.year }}"
          data-others="{{ link.others | escape }}">
        <div class="pub-main">
          <div class="pub-thumb">
            {% if link.image contains '.mp4' %}
            <video class="pub-media" src="{{ link.image }}"{% if link.poster %} poster="{{ link.poster }}"{% endif %} preload="auto" autoplay muted loop playsinline></video>
            {% else %}
            <img class="pub-media is-zoomable" src="{{ link.image }}" alt="{{ link.title | escape }}" loading="lazy" />
            {% endif %}
            <span class="venue-badge">{{ link.conference_short }}</span>
          </div>
          <div class="pub-info">
            <div class="pub-title">
              {% if link.pdf %}
              <a href="{{ link.pdf }}" target="_blank" rel="noopener">{{ link.title }}</a>
              {% elsif link.page %}
              <a href="{{ link.page }}" target="_blank" rel="noopener">{{ link.title }}</a>
              {% else %}
              <span>{{ link.title }}</span>
              {% endif %}
            </div>
            <div class="pub-authors">{{ link.authors }}</div>
            <div class="pub-venue">
              <em>{{ link.conference }}</em>{% if link.others %} <span class="pub-others">· {{ link.others }}</span>{% endif %}
            </div>
            <div class="pub-tags">
              {% if link.notes %}
                {% assign note_items = link.notes | split: "," %}
                {% for note in note_items %}
                  {% assign clean_note = note | strip %}
                  {% if clean_note != "" %}
                  <span class="meta-pill{% if clean_note contains 'CCF-A' or clean_note contains 'CAA-A+' %} pill-top{% elsif clean_note contains 'Best Paper' or clean_note contains 'Nomination' %} pill-award{% elsif clean_note contains 'Survey' or clean_note contains 'Data Article' %} pill-type{% endif %}">{{ clean_note }}</span>
                  {% endif %}
                {% endfor %}
              {% endif %}
              {% if link.gs_id %}
              <span class="meta-pill pill-cite is-empty" data-cite-for="{{ link.gs_id }}"></span>
              {% endif %}
            </div>
            <div class="pub-actions">
              {% if link.pdf %}
              <a class="action-btn" href="{{ link.pdf }}" target="_blank" rel="noopener"><i class="fa-regular fa-file-pdf"></i> PDF</a>
              {% endif %}
              {% if link.page %}
              <a class="action-btn" href="{{ link.page }}" target="_blank" rel="noopener"><i class="fa-solid fa-globe"></i> Project</a>
              {% endif %}
              {% if link.code %}
              <a class="action-btn" href="{{ link.code }}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Code / Data</a>
              {% endif %}
              <button type="button" class="action-btn bibtex-toggle"><i class="fa-solid fa-quote-right"></i> BibTeX</button>
            </div>
          </div>
        </div>
        <div class="bibtex-drawer" hidden>
          <div class="bibtex-drawer-head">
            <span>BibTeX</span>
            <button type="button" class="bibtex-copy-btn"><i class="fa-regular fa-copy"></i> Copy</button>
          </div>
          <pre class="bibtex-code"></pre>
        </div>
      </li>
      {% endfor %}

      {% for link in site.data.publications.Conference %}
      <li class="pub-item"
          data-topics="{{ link.topics | join: ',' }}"
          data-selected="{{ link.selected | default: false }}"
          data-gs-id="{{ link.gs_id }}"
          data-pub-type="inproceedings"
          data-title="{{ link.title | escape }}"
          data-authors="{{ link.authors | strip_html | escape }}"
          data-venue="{{ link.conference | escape }}"
          data-year="{{ link.year }}"
          data-others="{{ link.others | escape }}">
        <div class="pub-main">
          <div class="pub-thumb">
            {% if link.image contains '.mp4' %}
            <video class="pub-media" src="{{ link.image }}"{% if link.poster %} poster="{{ link.poster }}"{% endif %} preload="auto" autoplay muted loop playsinline></video>
            {% else %}
            <img class="pub-media is-zoomable" src="{{ link.image }}" alt="{{ link.title | escape }}" loading="lazy" />
            {% endif %}
            <span class="venue-badge badge-conf">{{ link.conference_short }}</span>
          </div>
          <div class="pub-info">
            <div class="pub-title">
              {% if link.pdf %}
              <a href="{{ link.pdf }}" target="_blank" rel="noopener">{{ link.title }}</a>
              {% elsif link.page %}
              <a href="{{ link.page }}" target="_blank" rel="noopener">{{ link.title }}</a>
              {% else %}
              <span>{{ link.title }}</span>
              {% endif %}
            </div>
            <div class="pub-authors">{{ link.authors }}</div>
            <div class="pub-venue">
              <em>{{ link.conference }}</em>{% if link.others %} <span class="pub-others">· {{ link.others }}</span>{% endif %}
            </div>
            <div class="pub-tags">
              {% if link.notes %}
                {% assign note_items = link.notes | split: "," %}
                {% for note in note_items %}
                  {% assign clean_note = note | strip %}
                  {% if clean_note != "" %}
                  <span class="meta-pill{% if clean_note contains 'CCF-A' or clean_note contains 'CAA-A+' %} pill-top{% elsif clean_note contains 'Best Paper' or clean_note contains 'Nomination' %} pill-award{% elsif clean_note contains 'Survey' or clean_note contains 'Data Article' %} pill-type{% endif %}">{{ clean_note }}</span>
                  {% endif %}
                {% endfor %}
              {% endif %}
              {% if link.gs_id %}
              <span class="meta-pill pill-cite is-empty" data-cite-for="{{ link.gs_id }}"></span>
              {% endif %}
            </div>
            <div class="pub-actions">
              {% if link.pdf %}
              <a class="action-btn" href="{{ link.pdf }}" target="_blank" rel="noopener"><i class="fa-regular fa-file-pdf"></i> PDF</a>
              {% endif %}
              {% if link.page %}
              <a class="action-btn" href="{{ link.page }}" target="_blank" rel="noopener"><i class="fa-solid fa-globe"></i> Project</a>
              {% endif %}
              {% if link.code %}
              <a class="action-btn" href="{{ link.code }}" target="_blank" rel="noopener"><i class="fa-brands fa-github"></i> Code</a>
              {% endif %}
              <button type="button" class="action-btn bibtex-toggle"><i class="fa-solid fa-quote-right"></i> BibTeX</button>
            </div>
          </div>
        </div>
        <div class="bibtex-drawer" hidden>
          <div class="bibtex-drawer-head">
            <span>BibTeX</span>
            <button type="button" class="bibtex-copy-btn"><i class="fa-regular fa-copy"></i> Copy</button>
          </div>
          <pre class="bibtex-code"></pre>
        </div>
      </li>
      {% endfor %}
    </ol>
  </div>

  <p class="pub-empty" id="pubEmptyState" hidden>
    No matching publications found. Try clearing the search query or switching topics.
  </p>
</section>
