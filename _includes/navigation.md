{% for link in site.data.navigation.main %}
<a class="nav-link" href="{{ link.url }}" data-section="{{ link.url | remove: '#' }}">{{ link.title }}</a>
{% endfor %}
