// 単元IDは保存履歴・診断と共通。順序と前提だけを更新する。
const paths = [
  "math foundation_numbers positive_negative calculation fractions_decimals percentage algebraic_expression linear_equation linear_graph expansion factorization square_root inequality sets_logic quadratic_function trigonometry data_analysis probability",
  "english foundation_sentence vocabulary be_verbs general_verbs questions_negatives tense tenses auxiliary_verbs comparison infinitive gerund reordering conversation notices_emails reading",
  "biology commonality_diversity cells metabolism genetic_information dna_replication protein_synthesis cell_division internal_environment nervous_hormonal blood_sugar immune_response immunity ecosystem",
  "science foundation_observation scientific_thinking_and_data experiment_design heat heat_and_energy light materials materials_and_resources food microbes microorganisms_and_life human_body landscape natural_environment_and_disasters space",
  "public foundation_citizenship public_foundations ethics human_rights constitution rights_and_law law_judiciary democracy_elections democratic_politics economy economy_and_life labor_social_security international_society international media_information",
  "geography foundation_map latitude_longitude time_difference map_scale maps_and_gis climate_graph natural_environment culture population_urban population_and_settlement agriculture industry trade industry_and_globalization disaster_prevention regional_issues",
  "history foundation_timeline citizen_revolutions industrial_revolution trade_and_industrialization opening_japan meiji_restoration imperialism modern_states_and_imperialism world_war_one_and_mass_society world_wars economic_crisis_and_world_war_two postwar_reform cold_war cold_war_and_globalization contemporary_society"
];

const prerequisites = {
  "positive_negative": [
    "foundation_numbers"
  ],
  "fractions_decimals": [
    "calculation"
  ],
  "percentage": [
    "fractions_decimals"
  ],
  "algebraic_expression": [
    "calculation"
  ],
  "linear_equation": [
    "algebraic_expression"
  ],
  "linear_graph": [
    "linear_equation"
  ],
  "expansion": [
    "algebraic_expression"
  ],
  "factorization": [
    "expansion"
  ],
  "square_root": [
    "calculation"
  ],
  "inequality": [
    "linear_equation"
  ],
  "quadratic_function": [
    "linear_graph",
    "expansion"
  ],
  "trigonometry": [
    "square_root"
  ],
  "data_analysis": [
    "percentage"
  ],
  "be_verbs": [
    "foundation_sentence"
  ],
  "tenses": [
    "tense"
  ],
  "auxiliary_verbs": [
    "general_verbs"
  ],
  "reordering": [
    "questions_negatives"
  ],
  "notices_emails": [
    "vocabulary"
  ],
  "reading": [
    "notices_emails"
  ],
  "cell_division": [
    "dna_replication"
  ],
  "blood_sugar": [
    "nervous_hormonal"
  ],
  "immunity": [
    "blood_sugar",
    "immune_response"
  ],
  "scientific_thinking_and_data": [
    "foundation_observation"
  ],
  "experiment_design": [
    "scientific_thinking_and_data"
  ],
  "heat_and_energy": [
    "heat"
  ],
  "materials_and_resources": [
    "materials"
  ],
  "microorganisms_and_life": [
    "microbes"
  ],
  "natural_environment_and_disasters": [
    "landscape"
  ],
  "public_foundations": [
    "foundation_citizenship"
  ],
  "constitution": [
    "human_rights"
  ],
  "law_judiciary": [
    "rights_and_law"
  ],
  "labor_social_security": [
    "economy"
  ],
  "latitude_longitude": [
    "foundation_map"
  ],
  "time_difference": [
    "latitude_longitude"
  ],
  "maps_and_gis": [
    "map_scale"
  ],
  "natural_environment": [
    "climate_graph"
  ],
  "regional_issues": [
    "disaster_prevention"
  ],
  "opening_japan": [
    "trade_and_industrialization"
  ],
  "meiji_restoration": [
    "opening_japan"
  ],
  "world_war_one_and_mass_society": [
    "modern_states_and_imperialism"
  ],
  "postwar_reform": [
    "economic_crisis_and_world_war_two"
  ],
  "cold_war": [
    "postwar_reform"
  ],
  "contemporary_society": [
    "cold_war_and_globalization"
  ]
};

export function applyLearningOrder(subjects) {
  for (const path of paths) {
    const [subjectId, ...topics] = path.split(" ");
    const { curriculum, studyData } = subjects[subjectId];
    topics.forEach((topic, index) => {
      const unit = curriculum[topic];
      unit.order = index + 1;
      unit.prerequisites = [...new Set([...(unit.prerequisites || []), ...(prerequisites[topic] || [])])];
      studyData[topic].order = unit.order;
      studyData[topic].prerequisites = unit.prerequisites;
    });
  }
}
