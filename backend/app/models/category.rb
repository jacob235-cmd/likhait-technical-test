class Category < ApplicationRecord
  has_many :expenses, dependent: :destroy
  
  validates :name, presence: true, uniqueness: true # Ensure category names are unique and not blank
end
