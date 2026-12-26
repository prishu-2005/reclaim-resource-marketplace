// ReClaim Resource Matching Algorithm

const calculateMatchScore = (resource, preferences) => {
  let score = 0;

  // 1. CATEGORY MATCH (40 POINTS)
  if (
    preferences.category &&
    resource.category?.toLowerCase() === preferences.category.toLowerCase()
  ) {
    score += 40;
  }

  // 2. LOCATION MATCH (30 POINTS)
  if (
    preferences.location &&
    resource.location?.toLowerCase().includes(
      preferences.location.toLowerCase()
    )
  ) {
    score += 30;
  }

  // 3. QUANTITY MATCH (20 POINTS)
  if (
    preferences.quantity &&
    resource.availableQuantity >= preferences.quantity
  ) {
    score += 20;
  }

  // 4. CONDITION MATCH (10 POINTS)
  if (
    preferences.condition &&
    resource.condition === preferences.condition
  ) {
    score += 10;
  }

  return score;
};

// RANK RESOURCES BY MATCHING SCORE
const getMatchedResources = (resources, preferences) => {
  return resources
    .map((resource) => ({
      ...resource.toObject(),
      matchScore: calculateMatchScore(resource, preferences),
    }))
    .sort((a, b) => b.matchScore - a.matchScore);
};

export {
  calculateMatchScore,
  getMatchedResources,
};