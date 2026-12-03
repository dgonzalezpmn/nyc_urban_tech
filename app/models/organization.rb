class Organization
  def self.find_by(identifier:)
    CSV
      .read(Rails.root.join("lib", "seeds", "organizations.csv"), headers: true)
      .map(&:to_h)
      .map(&:with_indifferent_access)
      .find { |org| org[:identifier] == identifier }
  end
end
