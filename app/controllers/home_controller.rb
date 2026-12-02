class HomeController < ApplicationController
  def index
    @projects = Project.all[0..9]
  end
end
