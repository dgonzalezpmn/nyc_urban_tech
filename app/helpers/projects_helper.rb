module ProjectsHelper
  def display_host(url)
    URI.parse(url).host.to_s.delete_prefix("www.")
  rescue URI::InvalidURIError
    url
  end
end
