class Project
  def self.all
    CSV.read(Rails.root.join("lib", "seeds", "projects.csv"), headers: true).map(&:to_h).map(&:with_indifferent_access)
  end
end
