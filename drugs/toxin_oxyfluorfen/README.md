<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Oxyfluorfen&quot;}]"></div>

# Oxyfluorfen

- **generic name:** Oxyfluorfen
- **T3DB:** [T3D3896](http://www.t3db.ca/toxins/T3D3896) · **PubChem:** [CID 39327](https://pubchem.ncbi.nlm.nih.gov/compound/39327)

## About

Oxyfluorfen is a selective pre and postemergent herbicide used to control certain annual broadleaf and grassy weeds in vegetables, fruit, cotton, es] ornamentals and on non-crop areas. It is a contact herbicide and light is required for it to affect target plants.

- **Category:** Household Toxin, Synthetic Toxin, Pesticide

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3896">T3DB T3D3896</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 42874-03-3</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| oxyfluorfen | parent | 361.7 | C15H11ClF3NO4 | PubChem | [39327](https://pubchem.ncbi.nlm.nih.gov/compound/39327) | Decrane_2023 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Decrane_2023_human_value](drugs/toxin_oxyfluorfen/Oxyfluorfen_Decrane2023_human_value.md) | — | parent + metabolite (no model) | 6 | Decrane R et al., Cross species extrapolation of the disr…, Current research in toxicol… (2023) | [10.1016/j.crtox.2023.100138](https://doi.org/10.1016/j.crtox.2023.100138) |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [↳ rat_value](drugs/toxin_oxyfluorfen/Oxyfluorfen_Decrane2023_rat_value.md) | — | retention function (no model) | 6 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Mittapalli_2022_No_specific_response_reported_for_oxyfluorfen](drugs/toxin_oxyfluorfen/pd_Mittapalli_2022_No_specific_response_reported_for_oxyfluorfe.md) | No specific response reported for oxyfluorfen · model not identified | — | Mittapalli RK et al., Oncology dose optimization paradigms: k…, Cancer chemotherapy and pha… (2022) | [10.1007/s00280-022-04444-0](https://doi.org/10.1007/s00280-022-04444-0) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 21:48 | 1:04:15 | 0/2/0 | 0/1/0 | 0/0/0 | 1,596,715/39,964 | einfracz / qwen3.8-27b | 103 | 18/77 | 103/0 | 0 |

## Coverage

- **PubMed hits:** 4654 matched, 328 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_32 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zhang_2024.pdf` | Zhang F et al., Predictions of tissue concentrations of…, SAR and QSAR in environment… (2024) | popPK | 9 | [10.1080/1062936X.2024.2333878](https://doi.org/10.1080/1062936X.2024.2333878) | [38588502](https://pubmed.ncbi.nlm.nih.gov/38588502) | The paper reports a PBPK model for oxyfluorfen in rats and humans, but specific numeric parameter values (half-lives, partition coefficients, etc.) are not present in the provided evidence. |
| `Beckett_1994.pdf` | Beckett WS, The epidemiology of occupational asthma, The European respiratory jo… (1994) | pd | 5 | [10.1183/09031936.94.07010161](https://doi.org/10.1183/09031936.94.07010161) | [8143816](https://www.ncbi.nlm.nih.gov/pubmed/8143816) | metadata signals extractable PD data (exposure-response) |
| `Gavrielov-Yusim_2012.pdf` | Gavrielov-Yusim N et al., Birth order and private voluntary immun…, Vaccine (2012) | pd | 5 | [10.1016/j.vaccine.2011.10.060](https://doi.org/10.1016/j.vaccine.2011.10.060) | [22079267](https://www.ncbi.nlm.nih.gov/pubmed/22079267) | metadata signals extractable PD data (exposure-response) |
| `Griesel_2026.pdf` | Griesel R et al., Antiviral Effect, Safety, and Tolerabil…, Clinical infectious disease… (2026) | pd | 5 | [10.1093/cid/ciag452](https://doi.org/10.1093/cid/ciag452) | [42525562](https://www.ncbi.nlm.nih.gov/pubmed/42525562) | metadata signals extractable PD data (exposure-response) |
| `Hansen-Cain_2013.pdf` | Hansen-Cain KM et al., Development of a postexposure biologic…, Journal of public health ma… (2013) | pd | 5 | [10.1097/PHH.0b013e3182703e06](https://doi.org/10.1097/PHH.0b013e3182703e06) | [23446879](https://www.ncbi.nlm.nih.gov/pubmed/23446879) | metadata signals extractable PD data (exposureresponse) |
| `Kondo_2020.pdf` | Kondo MC et al., Health impact assessment of Philadelphi…, The Lancet. Planetary health (2020) | pd | 5 | [10.1016/S2542-5196(20)30058-9](https://doi.org/10.1016/S2542-5196(20)30058-9) | [32353295](https://www.ncbi.nlm.nih.gov/pubmed/32353295) | metadata signals extractable PD data (exposure-response) |
| `Kuypers_2005.pdf` | Kuypers DR, Immunosuppressive drug monitoring - wha…, Transplant international :… (2005) | pd | 5 | [10.1111/j.1432-2277.2004.00041.x](https://doi.org/10.1111/j.1432-2277.2004.00041.x) | [15691265](https://www.ncbi.nlm.nih.gov/pubmed/15691265) | metadata signals extractable PD data (exposure-response) |
| `Li_2024.pdf` | Li H et al., Dose finding for ZSP1601 in patients wi…, European journal of pharmac… (2024) | pd | 5 | [10.1016/j.ejps.2024.106808](https://doi.org/10.1016/j.ejps.2024.106808) | [38788909](https://www.ncbi.nlm.nih.gov/pubmed/38788909) | metadata signals extractable PD data (exposure-response) |
| `Liu_2018.pdf` | Liu Y et al., Threshold Evaluation of Emergency Risk…, Risk analysis : an official… (2018) | pd | 5 | [10.1111/risa.12998](https://doi.org/10.1111/risa.12998) | [29637591](https://www.ncbi.nlm.nih.gov/pubmed/29637591) | metadata signals extractable PD data (exposure-response) |
| `Ma_2019.pdf` | Ma Y et al., Effects of extreme temperatures on hosp…, Environmental science and p… (2019) | pd | 5 | [10.1007/s11356-018-3855-4](https://doi.org/10.1007/s11356-018-3855-4) | [30506386](https://www.ncbi.nlm.nih.gov/pubmed/30506386) | metadata signals extractable PD data (exposure-response) |
| `Mittapalli_2022.pdf` | Mittapalli RK et al., Oncology dose optimization paradigms: k…, Cancer chemotherapy and pha… (2022) | pd | 5 | [10.1007/s00280-022-04444-0](https://doi.org/10.1007/s00280-022-04444-0) | [35965268](https://www.ncbi.nlm.nih.gov/pubmed/35965268) | metadata signals extractable PD data (exposure-response) |
| `Santos_2023.pdf` | Santos FCF et al., Toxicokinetics and toxicodynamics of ch…, The Science of the total en… (2023) | pd | 5 | [10.1016/j.scitotenv.2022.159868](https://doi.org/10.1016/j.scitotenv.2022.159868) | [36328254](https://www.ncbi.nlm.nih.gov/pubmed/36328254) | metadata signals extractable PD data (EC50) |
| `Steenland_2004.pdf` | Steenland K et al., A practical guide to dose-response anal…, Epidemiology (Cambridge, Ma… (2004) | pd | 5 | [10.1097/01.ede.0000100287.45004.e7](https://doi.org/10.1097/01.ede.0000100287.45004.e7) | [14712148](https://www.ncbi.nlm.nih.gov/pubmed/14712148) | metadata signals extractable PD data (exposureresponse) |
| `Tang_2014.pdf` | Tang D et al., Health benefits of improving air qualit…, Environment international (2014) | pd | 5 | [10.1016/j.envint.2014.07.016](https://doi.org/10.1016/j.envint.2014.07.016) | [25168129](https://www.ncbi.nlm.nih.gov/pubmed/25168129) | metadata signals extractable PD data (exposure-response) |
| `Wagner_2009.pdf` | Wagner JB, Genomics and Precision Medicine to Dire…, Progress in pediatric cardi… (2009) | pd | 5 | [10.1016/j.ppedcard.2019.101145](https://doi.org/10.1016/j.ppedcard.2019.101145) | [32855589](https://www.ncbi.nlm.nih.gov/pubmed/32855589) | metadata signals extractable PD data (exposure-response) |
| `van_2011.pdf` | van den Anker JN et al., Developmental pharmacokinetics, Handbook of experimental ph… (2011) | pd | 5 | [10.1007/978-3-642-20195-0_2](https://doi.org/10.1007/978-3-642-20195-0_2) | [21882105](https://www.ncbi.nlm.nih.gov/pubmed/21882105) | metadata signals extractable PD data (exposure-response) |
| `Churchill_1983.pdf` | Churchill PC et al., Evidence that beta 1-adrenoceptor activ…, Endocrinology (1983) | pd | 4 | [10.1210/endo-113-2-687](https://doi.org/10.1210/endo-113-2-687) | [6307647](https://www.ncbi.nlm.nih.gov/pubmed/6307647) | metadata signals extractable PD data (sigmoid) |
| `Abbes_2024.pdf` | Abbes H et al., SLCO1B1 and ABCG2 genotype-informed phe…, Basic & clinical pharmacolo… (2024) | pgx | 8 | [10.1111/bcpt.14046](https://doi.org/10.1111/bcpt.14046) | [39011815](https://www.ncbi.nlm.nih.gov/pubmed/39011815) | metadata signals extractable PGX data (SLCO1B1, PK/PD-context) |
| `Bi_2018.pdf` | Bi YA et al., Organic Anion Transporter 2 Mediates He…, The Journal of pharmacology… (2018) | pgx | 8 | [10.1124/jpet.117.245951](https://doi.org/10.1124/jpet.117.245951) | [29326367](https://www.ncbi.nlm.nih.gov/pubmed/29326367) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Cichon_2000.pdf` | Cichon S et al., Pharmacogenetics of schizophrenia, American journal of medical… (2000) | pgx | 8 | [10.1002/(sici)1096-8628(200021)97:1&lt;98::aid-ajmg12&gt;3.0.co;2-w](https://doi.org/10.1002/(sici)1096-8628(200021)97:1<98::aid-ajmg12>3.0.co;2-w) | [10813809](https://www.ncbi.nlm.nih.gov/pubmed/10813809) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Dong_2022.pdf` | Dong J et al., Development of Physiology Based Pharmac…, Pharmaceutical research (2022) | pgx | 8 | [10.1007/s11095-022-03289-9](https://doi.org/10.1007/s11095-022-03289-9) | [35725843](https://www.ncbi.nlm.nih.gov/pubmed/35725843) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Knadler_2011.pdf` | Knadler MP et al., Duloxetine: clinical pharmacokinetics a…, Clinical pharmacokinetics (2011) | pgx | 8 | [10.2165/11539240-000000000-00000](https://doi.org/10.2165/11539240-000000000-00000) | [21366359](https://www.ncbi.nlm.nih.gov/pubmed/21366359) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Kneller_2020.pdf` | Kneller LA et al., Physiologically Based Pharmacokinetic M…, Clinical pharmacokinetics (2020) | pgx | 8 | [10.1007/s40262-019-00793-x](https://doi.org/10.1007/s40262-019-00793-x) | [31359271](https://www.ncbi.nlm.nih.gov/pubmed/31359271) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Vieira_2014.pdf` | Vieira MD et al., PBPK model describes the effects of com…, Clinical pharmacology and t… (2014) | pgx | 8 | [10.1038/clpt.2014.43](https://doi.org/10.1038/clpt.2014.43) | [24556783](https://www.ncbi.nlm.nih.gov/pubmed/24556783) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Othman_2007.pdf` | Othman AA et al., Transport, metabolism, and in vivo popu…, The Journal of pharmacology… (2007) | pgx | 7 | [10.1124/jpet.106.111245](https://doi.org/10.1124/jpet.106.111245) | [17003230](https://www.ncbi.nlm.nih.gov/pubmed/17003230) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Ramsden_2019.pdf` | Ramsden D et al., Perspectives from the Innovation and Qu…, Drug metabolism and disposi… (2019) | pgx | 7 | [10.1124/dmd.119.087270](https://doi.org/10.1124/dmd.119.087270) | [31439574](https://www.ncbi.nlm.nih.gov/pubmed/31439574) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Tripathi_2025.pdf` | Tripathi S et al., Exploring the Role of Deutetrabenazine…, Current reviews in clinical… (2025) | pgx | 7 | [10.2174/0127724328312991241001051813](https://doi.org/10.2174/0127724328312991241001051813) | [39415318](https://www.ncbi.nlm.nih.gov/pubmed/39415318) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Catteau_1995.pdf` | Catteau A et al., A population and family study of CYP1A2…, European journal of clinica… (1995) | pgx | 5 | [10.1007/BF00196856](https://doi.org/10.1007/BF00196856) | [7720764](https://www.ncbi.nlm.nih.gov/pubmed/7720764) | metadata signals extractable PGX data (CYP1A2) |
| `Honchel_1993.pdf` | Honchel R et al., Human thiopurine methyltransferase: mol…, Molecular pharmacology (1993) | pgx | 5 |  | [8316220](https://www.ncbi.nlm.nih.gov/pubmed/8316220) | metadata signals extractable PGX data (TPMT) |
| `Löscher_2009.pdf` | Löscher W et al., The clinical impact of pharmacogenetics…, Epilepsia (2009) | pgx | 5 | [10.1111/j.1528-1167.2008.01716.x](https://doi.org/10.1111/j.1528-1167.2008.01716.x) | [18627414](https://www.ncbi.nlm.nih.gov/pubmed/18627414) | metadata signals extractable PGX data (ABCB1) |
| `Pratt_2024.pdf` | Pratt VM et al., DPYD Genotyping Recommendations: A Join…, The Journal of molecular di… (2024) | pgx | 5 | [10.1016/j.jmoldx.2024.05.015](https://doi.org/10.1016/j.jmoldx.2024.05.015) | [39032821](https://www.ncbi.nlm.nih.gov/pubmed/39032821) | metadata signals extractable PGX data (DPYD) |
| `Sicova_2021.pdf` | Sicova M et al., Caffeine, genetic variation and anaerob…, European journal of applied… (2021) | pgx | 5 | [10.1007/s00421-021-04799-x](https://doi.org/10.1007/s00421-021-04799-x) | [34529114](https://www.ncbi.nlm.nih.gov/pubmed/34529114) | metadata signals extractable PGX data (CYP1A2) |

<sub>queue written 2026-12-06 21:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abbes_2024 | not_relevant | 0 | 0 | The paper focuses on ramipril, not oxyfluorfen. |
| popPK | Abrahamsson_2020 | irrelevant | 0 | 0 | The paper is a review of the OrBiTo project focused on oral biopharmaceutics and PBPK modeling methodologies, and does not report specific kinetic parameters for oxyfluorfen. |
| popPK | Ackerly_1995 | irrelevant | 0 | 0 | no_text gate: only 94 chars of text extracted (&lt; 400) |
| popPK | Ai_2024 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for ractopamine in goats, not for oxyfluorfen. |
| popPK | An_2024 | irrelevant | 0 | 0 | The paper is a review of siRNA pharmacokinetics and contains no mention or data for the substance oxyfluorfen. |
| popPK | Anacléto_2024 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Anand_2022 | irrelevant | 0 | 0 | The paper is a review on PBPK modeling in biopharmaceutics and does not contain any kinetic parameters for oxyfluorfen. |
| popPK | Anderson_1989 | irrelevant | 0 | 0 | The paper is a general review of risk assessment trends and contains no specific toxicokinetic data or parameters for oxyfluorfen. |
| popPK | Arbuckle_2023 | irrelevant | 0 | 0 | The paper focuses on phthalate metabolites in human urine and does not mention oxyfluorfen or provide any toxicokinetic parameters for it. |
| popPK | Arvidsson_2021 | irrelevant | 0 | 0 | The paper is an occupational health study regarding musculoskeletal disorders and physical workload, and contains no mention of oxyfluorfen or any toxicokinetic parameters. |
| PGx | Backer_2008 | not_relevant | 0 | 0 | The paper studies trihalomethanes (THMs), not oxyfluorfen. |
| PGx | Bacon_1995 | not_relevant | 0 | 0 | The paper studies Marek's disease vaccine efficacy in chickens, which is unrelated to the human drug oxyfluorfen. |
| popPK | Ball_2020 | irrelevant | 0 | 0 | The paper is a general review on read-across methodologies and toxicokinetic considerations, containing no specific quantitative kinetic parameters for oxyfluorfen. |
| popPK | Bangphumi_2016 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for curcumin diethyl disuccinate and curcumin, not oxyfluorfen. |
| popPK | Baud_1995 | irrelevant | 0 | 0 | The paper is a general review on antidotes modifying toxicokinetics and does not report quantitative kinetic parameters for oxyfluorfen. |
| popPK | Beckett_1994 | irrelevant | 0 | 0 | no_text gate: only 39 chars of text extracted (&lt; 400) |
| popPK | Bencivenga_2020 | irrelevant | 0 | 0 | The study focuses on injection volume limits in guinea pigs using iohexol and saline, with no mention or data for oxyfluorfen. |
| popPK | Berggren_2023 | irrelevant | 0 | 0 | The paper is a policy and conceptual commentary on EU regulatory frameworks and does not report any quantitative toxicokinetic parameters for oxyfluorfen. |
| popPK | Bertotto_2020 | irrelevant | 0 | 0 | The paper is a review of microbiota-neurotoxicity interactions in zebrafish and does not report quantitative kinetic parameters for oxyfluorfen. |
| popPK | Bhandari_2006 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Bi_2018 | not_relevant | 0 | 0 | The paper focuses on tolbutamide and OAT2 transport, not oxyfluorfen. |
| popPK | Bianco_2002 | irrelevant | 0 | 0 | The paper is a review on iodothyronine deiodinases and does not mention oxyfluorfen or report any toxicokinetic parameters for it. |
| PGx | Blau_1992 | not_relevant | 0 | 0 | The study investigates the comparison between esmolol and sodium nitroprusside for controlled hypotension and does not involve the drug oxyfluorfen or any pharmacogenomic factors. |
| PGx | Bois_1999 | not_relevant | 0 | 0 | The paper discusses toxicokinetics of butadiene, not oxyfluorfen, and does not involve pharmacogenomics. |
| popPK | Bolognesi_2016 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Boorman_1999 | irrelevant | 0 | 0 | The paper is a review of disinfection byproducts (DBPs) and oxyfluorfen is not mentioned in the provided evidence. |
| PGx | Borecki_1990 | not_relevant | 0 | 0 | The paper discusses genetic hemochromatosis and iron metabolism, not the pharmacokinetics or pharmacodynamics of oxyfluorfen. |
| popPK | Borghardt_2015 | irrelevant | 0 | 0 | The paper is a review on pharmacokinetic modeling of orally inhaled drugs and does not contain any data for the subject substance oxyfluorfen. |
| popPK | Brodney_2012 | irrelevant | 0 | 0 | The paper describes the development of 5-HT4 agonists for Alzheimer's disease and does not contain any data or parameters for the herbicide oxyfluorfen. |
| popPK | Calabrese_2020 | irrelevant | 0 | 0 | The paper discusses the history of radiation biology and cancer risk assessment models, with no mention of oxyfluorfen or any toxicokinetic parameters. |
| popPK | Calderazzo_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Caleffi-Marchesini_2024 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of lamotrigine (LTG), not oxyfluorfen. |
| popPK | Campbell_1993 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Cascorbi_2018 | not_relevant | 0 | 0 | The text is a general introduction to pharmacogenomics and precision medicine and does not mention the drug oxyfluorfen or any specific PK/PD effects. |
| PGx | Catteau_1995 | not_relevant | 0 | 0 | The study focuses on caffeine metabolism and CYP1A2, not oxyfluorfen. |
| PGx | Caudle_2017 | not_relevant | 0 | 0 | The paper focuses on standardizing nomenclature for pharmacogenetic test results and does not report any pharmacokinetic or pharmacodynamic data for oxyfluorfen. |
| popPK | Cavallari_2007 | irrelevant | 0 | 0 | The paper studies the association between particulate matter (PM2.5) exposure and heart rate variability in humans; it does not report any toxicokinetic parameters for oxyfluorfen. |
| popPK | Cedillo-González_2023 | irrelevant | 0 | 0 | The paper is a chemoinformatics study of G9a inhibitors and does not report any toxicokinetic parameters for oxyfluorfen. |
| PGx | Chang_2018 | not_relevant | 0 | 0 | The paper reviews chemotherapy-induced cardiotoxicity and does not mention oxyfluorfen or its pharmacokinetics/pharmacodynamics. |
| popPK | Chapel_2016 | irrelevant | 0 | 0 | The paper analyzes the dose-response relationship of lurasidone in humans and contains no data or parameters for oxyfluorfen. |
| popPK | Chatzistamoulou_2022 | irrelevant | 0 | 0 | The paper is a study on European SME resource efficiency and sustainability commitment, containing no data on oxyfluorfen or toxicokinetic parameters. |
| popPK | Chen_2012 | irrelevant | 0 | 0 | The paper is a general review of PK/PD modeling applications in drug development and does not contain specific kinetic data for oxyfluorfen. |
| PGx | Chen_2012 | not_relevant | 0 | 0 | The paper is a general review of PK/PD modeling applications in early drug development and does not report specific pharmacogenomic effects on oxyfluorfen. |
| popPK | Chen_2020 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for fenebrutinib, not oxyfluorfen. |
| popPK | Chothe_2022 | irrelevant | 0 | 0 | The paper is a general review of drug transporter sciences and does not report specific toxicokinetic parameters for oxyfluorfen. |
| popPK | Chothe_2023 | irrelevant | 0 | 0 | The paper is a general review of drug transporters and does not report specific kinetic parameters for oxyfluorfen. |
| popPK | Chung_2024 | irrelevant | 0 | 0 | The paper analyzes subjective unmet healthcare needs in South Korea and contains no mention of oxyfluorfen or toxicokinetic data. |
| PGx | Cicali_2021 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of levonorgestrel and does not mention oxyfluorfen or any pharmacogenomic factors. |
| PGx | Cichon_2000 | not_relevant | 0 | 0 | The paper is a general review on pharmacogenetics in schizophrenia and does not mention oxyfluorfen or its PK/PD parameters. |
| popPK | Clark_2020 | irrelevant | 0 | 0 | The paper focuses on the design and prediction of novel antimalarial compounds (2-aminopropylaminoquinolones) and does not contain any data or parameters for the substance oxyfluorfen. |
| PGx | Coates_1992 | not_relevant | 0 | 0 | The paper discusses inherited mitochondrial fatty acid oxidation defects and has no mention of oxyfluorfen or its pharmacokinetics/pharmacodynamics. |
| popPK | Conti_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Cook_2018 | not_relevant | 0 | 0 | The paper is a general review of precision medicine principles and provides no specific pharmacogenomic data for oxyfluorfen. |
| popPK | Cook_2021 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for plutonium-239, not oxyfluorfen. |
| PGx | Cooper-DeHoff_2022 | not_relevant | 0 | 0 | The paper discusses pharmacogenetics for statins, not oxyfluorfen. |
| PGx | Corponi_2018 | not_relevant | 0 | 0 | The text is a general review of pharmacogenetics in psychiatry and does not mention oxyfluorfen or any specific gene-drug interaction data. |
| PGx | Crabbe_1984 | not_relevant | 0 | 0 | The paper discusses pharmacogenetics of alcohol dependence and does not mention oxyfluorfen. |
| popPK | Csandy_1995 | irrelevant | 0 | 0 | The paper discusses metabolic kinetics for various alkenes (e.g., vinyl chloride, styrene) in rats, but oxyfluorfen is not mentioned or included in the study. |
| popPK | Csenki_2020 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | De_2011 | not_relevant | 0 | 0 | The paper discusses glucocorticoid resistance in inflammatory bowel disease, not oxyfluorfen pharmacogenomics. |
| popPK | De_2018 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of temozolomide, not oxyfluorfen. |
| popPK | De_2025 | irrelevant | 0 | 0 | The paper focuses on benchmark dose modeling for inorganic arsenic epidemiology and does not report any toxicokinetic parameters for oxyfluorfen. |
| popPK | Deepika_2022 | irrelevant | 0 | 0 | The paper reviews toxicokinetic parameters (half-lives) for PFAS compounds (PFOA, PFOS), not oxyfluorfen. |
| popPK | Desai_1994 | irrelevant | 0 | 0 | The paper studies local anesthetics (procaine, tetracaine, etc.) in detergent micelles and does not mention or report data for oxyfluorfen. |
| popPK | Doe_2006 | irrelevant | 0 | 0 | The paper is a general methodological proposal for toxicity testing strategies and does not report specific quantitative toxicokinetic parameters for oxyfluorfen. |
| popPK | Doerge_2008 | irrelevant | 0 | 0 | The paper focuses on acrylamide toxicokinetics and risk, with no mention of oxyfluorfen. |
| PGx | Dong_2022 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of Voriconazole and Venetoclax, not oxyfluorfen. |
| popPK | Dow_2017 | irrelevant | 0 | 0 | The study focuses on tafenoquine and does not report any quantitative toxicokinetic parameters for oxyfluorfen. |
| popPK | Dusing_2020 | irrelevant | 0 | 0 | The paper is an epidemiological study on children's exposure to violence and posttraumatic stress symptoms, containing no toxicokinetic data for oxyfluorfen. |
| popPK | Duy_2014 | irrelevant | 0 | 0 | The paper is a public health equity study regarding healthcare utilization in Vietnam and contains no toxicokinetic data or parameters for oxyfluorfen. |
| popPK | Eigenmann_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for T-cell bispecific antibodies (cibisatamab and CEACAM5-TCB), not for the herbicide oxyfluorfen. |
| PGx | Ekins_2006 | not_relevant | 0 | 0 | The paper is a review of systems biology approaches for ADME/Tox and does not mention oxyfluorfen or report pharmacogenomic effects on specific PK/PD parameters. |
| PGx | Ellett_1991 | not_relevant | 0 | 0 | The paper describes Alpha-1 antitrypsin deficiency and its treatment, with no mention of oxyfluorfen. |
| PGx | Elosua_2017 | not_relevant | 0 | 0 | The paper is a general review of ischemic heart disease genetics and does not discuss oxyfluorfen or its pharmacokinetics/pharmacodynamics. |
| popPK | Emelko_2019 | irrelevant | 0 | 0 | The paper focuses on quantitative microbial risk assessment for enteric viruses in water and does not mention oxyfluorfen or its toxicokinetics. |
| PGx | Everett_2019 | not_relevant | 0 | 0 | The text discusses pharmacometabonomics for predicting drug effects (e.g., for paracetamol) but does not report any specific pharmacogenomic effects on PK/PD parameters for oxyfluorfen. |
| popPK | Faleiros_2022 | irrelevant | 0 | 0 | The paper focuses on CFD modeling of SARS-CoV-2 droplet dispersion and contains no data or parameters for oxyfluorfen. |
| popPK | Filipski_2015 | irrelevant | 0 | 0 | The paper is a health insurance and poverty study in rural China and does not contain any data on oxyfluorfen or toxicokinetic parameters. |
| popPK | Fisher_2023 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Foxenberg_2011 | not_relevant | 0 | 0 | The paper focuses on chlorpyrifos and parathion, not oxyfluorfen. |
| PGx | Frank_1976 | not_relevant | 0 | 0 | The paper discusses enzyme thermodynamics in bacteria and does not mention oxyfluorfen or any pharmacokinetic/pharmacodynamic parameters. |
| PGx | Friede_2017 | not_relevant | 0 | 0 | The paper reviews pharmacogenetics for cardiovascular drugs (statins, P2Y12 inhibitors, anticoagulants) and does not mention oxyfluorfen. |
| PGx | Garvey_2018 | not_relevant | 0 | 0 | The paper is a review of inotropes in preterm infants and does not report data on the specific drug oxyfluorfen or any pharmacogenomic effects. |
| popPK | Gaud_2024 | irrelevant | 0 | 0 | The paper focuses on the PBPK modeling of rosiglitazone, not oxyfluorfen. |
| popPK | Gavrielov-Yusim_2012 | irrelevant | 0 | 0 | The paper is an epidemiological study on varicella vaccination in children and contains no toxicokinetic data for oxyfluorfen. |
| PGx | Geeleher_2017 | not_relevant | 0 | 0 | The text is a laboratory profile for pharmacogenomic research on anticancer agents, containing no data or information regarding oxyfluorfen. |
| popPK | German_2019 | irrelevant | 0 | 0 | The paper reports PBPK parameters for morphine and naloxone, not oxyfluorfen. |
| PGx | Gerner_2021 | not_relevant | 0 | 0 | The paper focuses on a PBPK model of cabozantinib, not oxyfluorfen, and does not report pharmacogenomic effects. |
| popPK | Ghate_2020 | irrelevant | 0 | 0 | The paper focuses on radiobiological dose-response modeling for cancer radiotherapy and contains no data on oxyfluorfen. |
| popPK | Gonzalez_2013 | irrelevant | 0 | 0 | The paper is a review on measuring unbound concentrations of anti-infective agents and does not report any kinetic parameters for oxyfluorfen. |
| popPK | Good_2019 | irrelevant | 0 | 0 | The paper focuses on predicting ventilation rates for air pollution exposure and does not contain any kinetic parameters for oxyfluorfen. |
| popPK | Griesel_2026 | irrelevant | 0 | 0 | no_text gate: only 123 chars of text extracted (&lt; 400) |
| popPK | Grupp_2023 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Guo_2021 | not_relevant | 0 | 0 | The paper reviews pharmacogenomics of Type 2 diabetes medications and does not mention oxyfluorfen. |
| popPK | Guo_2025 | irrelevant | 0 | 0 | The paper is a sociological study on income inequality and subjective well-being in rural China, containing no toxicokinetic data for oxyfluorfen or any chemical substance. |
| popPK | Gómez-López_2020 | irrelevant | 0 | 0 | The paper is a review of antifungal therapeutic drug monitoring and does not mention oxyfluorfen or provide any toxicokinetic parameters for it. |
| popPK | Halperin_2019 | irrelevant | 0 | 0 | The paper focuses on olfactory receptors in the murine renal cortex and their ligands, with no mention of oxyfluorfen or its toxicokinetic parameters. |
| popPK | Hamon_2015 | irrelevant | 0 | 0 | The paper is a methodological review on PBPK modeling for generic drug toxicity and does not report any quantitative kinetic parameters for oxyfluorfen. |
| PGx | Han_2019 | not_relevant | 0 | 0 | The paper reviews the genetics of diabetic retinopathy and does not mention oxyfluorfen or any pharmacokinetic/pharmacodynamic effects. |
| popPK | Han_2024 | irrelevant | 0 | 0 | The paper is a review on in vitro to in vivo extrapolation methods and does not report specific kinetic parameters for oxyfluorfen. |
| popPK | Hanan_2018 | irrelevant | 0 | 0 | The paper is a systematic review on the cytotoxicity of plant-mediated metallic nanoparticles and does not report any toxicokinetic parameters for oxyfluorfen. |
| popPK | Hansen-Cain_2013 | irrelevant | 0 | 0 | The paper describes the development of a triage algorithm for biological exposures and does not report any toxicokinetic parameters for oxyfluorfen. |
| PGx | Harris_2021 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics for Proton Pump Inhibitors (PPIs), not oxyfluorfen. |
| popPK | Haselman_2023 | irrelevant | 0 | 0 | The paper describes a model of the hypothalamic-pituitary-thyroid axis in Xenopus laevis and does not report quantitative toxicokinetic parameters for oxyfluorfen. |
| popPK | He_2021 | irrelevant | 0 | 0 | The paper exclusively discusses the pharmacokinetics of dasatinib, with no mention of oxyfluorfen. |
| popPK | Hernández-Torres_2008 | irrelevant | 0 | 0 | The paper is an epidemiological study of health insurance coverage in Mexico and contains no data on oxyfluorfen or any toxicokinetic parameters. |
| PGx | Hilbish_1985 | not_relevant | 0 | 0 | The paper studies the Lap locus in mussels and has no connection to oxyfluorfen. |
| PGx | Honchel_1993 | not_relevant | 0 | 0 | The paper discusses thiopurine methyltransferase (TPMT) and thiopurine drugs, not oxyfluorfen. |
| popPK | Hopf_2024 | irrelevant | 0 | 0 | The paper is a general review on occupational biomonitoring methods and guidelines and does not report quantitative toxicokinetic parameters for oxyfluorfen. |
| PGx | Huang_2017 | not_relevant | 0 | 0 | The paper concerns atomoxetine, not oxyfluorfen. |
| popPK | Hwang_2024 | irrelevant | 0 | 0 | The paper is a narrative review on lipid emulsion therapy for neuropsychiatric drug toxicity and does not contain any kinetic parameters or data for oxyfluorfen. |
| PGx | Ibrahim_2023 | not_relevant | 0 | 0 | The paper focuses on computational drug design for antimalarial compounds (benzoheterocyclic 4-aminoquinolines) and does not involve the drug oxyfluorfen or any pharmacogenomic analysis. |
| PGx | Jackson_2023 | not_relevant | 0 | 0 | The paper is a general minireview on drug metabolism phenotyping and precision medicine, with no specific study or data regarding oxyfluorfen. |
| popPK | Jairam_2024 | irrelevant | 0 | 0 | The paper describes PBPK models for protein therapeutics (antibodies) in rabbits and does not mention or contain kinetic parameters for the herbicide oxyfluorfen. |
| popPK | Jeon_2022 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetic modeling for siRNA therapeutics and contains no data or parameters for the chemical substance oxyfluorfen. |
| popPK | Johnson_2024 | irrelevant | 0 | 0 | The paper focuses on radiotherapy planning and cancer risk models and does not contain any data or parameters related to the chemical substance oxyfluorfen. |
| popPK | Jones_2016 | irrelevant | 0 | 0 | The paper discusses computational prediction of partition coefficients for the SAMPL5 challenge set and does not report specific quantitative toxicokinetic parameters for oxyfluorfen. |
| popPK | Joubert_2022 | irrelevant | 0 | 0 | The paper is a review of statistical methods for epidemiological mixtures research and does not report any toxicokinetic parameters for oxyfluorfen. |
| popPK | Katona_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Kellogg_2023 | irrelevant | 0 | 0 | The paper is a review of the HINT computational method for biomolecular interaction scoring and contains no toxicokinetic data for oxyfluorfen. |
| popPK | Kesisoglou_2023 | irrelevant | 0 | 0 | The paper discusses food effect assessment for pharmaceutical drugs using PBPK modeling and does not report any toxicokinetic parameters for the pesticide oxyfluorfen. |
| PGx | Knadler_2011 | not_relevant | 0 | 0 | The paper discusses duloxetine pharmacokinetics and its interactions with CYP2D6, not oxyfluorfen. |
| PGx | Kneller_2020 | not_relevant | 0 | 0 | The paper analyzes the pharmacogenomics of risperidone, not oxyfluorfen. |
| PGx | Kneller_2020_2 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on the pharmacokinetics of risperidone, not oxyfluorfen. |
| popPK | Kondo_2020 | irrelevant | 0 | 0 | no_text gate: only 71 chars of text extracted (&lt; 400) |
| popPK | Korzekwa_2014 | irrelevant | 0 | 0 | The paper describes compartmental models for P-glycoprotein transport using generic drugs or cell lines, with no mention of oxyfluorfen or specific kinetic parameters for it. |
| PGx | Krause_2022 | not_relevant | 0 | 0 | The paper discusses the implementation of a pharmacogenetic consultation service in psychiatry and does not report any specific gene-drug interaction for oxyfluorfen. |
| popPK | Kulaš_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Kutumova_2022 | irrelevant | 0 | 0 | The paper is a review of PBPK modeling for nanoparticles and does not report any kinetic parameters for the specific substance oxyfluorfen. |
| popPK | Kuypers_2005 | irrelevant | 0 | 0 | no_text gate: only 105 chars of text extracted (&lt; 400) |
| popPK | Labarthe_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for tenofovir, emtricitabine, and dolutegravir, not for the subject substance oxyfluorfen. |
| PGx | Labourier_2008 | not_relevant | 0 | 0 | The text describes a diagnostics company's products and focus on oncology, containing no information about oxyfluorfen or specific pharmacogenomic effects on PK/PD parameters. |
| popPK | Lai_2023 | irrelevant | 0 | 0 | The paper is a review on the peptide hormone irisin in domestic animals and contains no data or mention of oxyfluorfen. |
| popPK | Le_2024 | irrelevant | 0 | 0 | The paper is a protocol for a clinical trial regarding PTSD prevention in military personnel and contains no data or parameters related to the toxicokinetics of oxyfluorfen. |
| popPK | Lee_2016 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Legedza_2000 | irrelevant | 0 | 0 | The paper describes a statistical design for Phase I clinical trials and does not report any toxicokinetic parameters for oxyfluorfen. |
| popPK | Lehmann_2018 | irrelevant | 0 | 0 | The paper is a review of environmental chemicals (primarily persistent organic pollutants and metals) in breast milk and infant formula, and oxyfluorfen is not mentioned or studied. |
| PGx | Lesko_2012 | not_relevant | 0 | 0 | The text is a general review of drug individualization strategies and does not mention oxyfluorfen or specific pharmacogenomic data for it. |
| popPK | Lesko_2021 | irrelevant | 0 | 0 | The paper is a general perspective on model-informed drug development and does not contain any toxicokinetic data or parameters for oxyfluorfen. |
| popPK | Leslie_2022 | irrelevant | 0 | 0 | The paper reports on plastic particle concentrations in human blood and does not mention oxyfluorfen or provide any toxicokinetic parameters for it. |
| popPK | León_2017 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Li_2024 | irrelevant | 0 | 0 | no_text gate: only 135 chars of text extracted (&lt; 400) |
| PGx | Lin_2020 | not_relevant | 0 | 0 | The paper studies rapamycin, not oxyfluorfen. |
| popPK | Lindrooth_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Liu_2018 | not_relevant | 0 | 0 | The paper focuses on a general methodology for pharmacogenomic medication risk assessment in polypharmacy and does not report specific PK/PD data for the drug oxyfluorfen. |
| popPK | Liu_2018_2 | irrelevant | 0 | 0 | no_text gate: only 110 chars of text extracted (&lt; 400) |
| PGx | Lolodi_2017 | not_relevant | 0 | 0 | The paper is a review on CYP3A4/3A5 expression in cancer and does not mention oxyfluorfen or provide specific pharmacogenomic PK/PD data for this drug. |
| popPK | Lucchini_1995 | irrelevant | 0 | 0 | The paper studies manganese toxicokinetics and neurobehavioral effects in humans, with no mention of oxyfluorfen. |
| popPK | Luo_2020 | irrelevant | 0 | 0 | The paper describes a mouse model for tracking cardiac exosomes using a luciferase reporter and contains no data or mention of the substance oxyfluorfen. |
| PGx | Löscher_2009 | not_relevant | 0 | 0 | The paper reviews pharmacogenetics in epilepsy treatment and does not mention the herbicide oxyfluorfen. |
| popPK | Ma_2019 | irrelevant | 0 | 0 | The paper is an epidemiological study on extreme temperatures and respiratory ER visits, with no mention of oxyfluorfen or any toxicokinetic parameters. |
| popPK | Malhotra_2017 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Mallén_2024 | irrelevant | 0 | 0 | The paper focuses on the formulation of lipid nanoparticles for nucleic acid delivery and does not contain any data regarding oxyfluorfen. |
| popPK | Matheson_2024 | irrelevant | 0 | 0 | The paper reports passive sampling exposure data in dogs and does not contain quantitative toxicokinetic parameters for oxyfluorfen. |
| PGx | McCune_2018 | not_relevant | 0 | 0 | The paper studies IMPDH pharmacogenetics and MMF/GVHD outcomes, with no mention of oxyfluorfen or its PK/PD parameters. |
| popPK | McGee_2023 | irrelevant | 0 | 0 | The paper is a statistical methodology study on environmental mixtures (PCBs/dioxins) and does not contain toxicokinetic parameters for oxyfluorfen. |
| popPK | Menzel_1988 | irrelevant | 0 | 0 | The paper focuses on PB-PK modeling for nickel, not oxyfluorfen. |
| popPK | Michaels_2021 | irrelevant | 0 | 0 | The paper is a review focused on developing kinase inhibitors for giardiasis and does not report any toxicokinetic parameters for oxyfluorfen. |
| popPK | Michelet_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for hydrocortisone (a corticosteroid), not for oxyfluorfen. |
| popPK | Minneman_1994 | irrelevant | 0 | 0 | The paper discusses alpha 1-adrenergic receptor subtypes and does not mention oxyfluorfen or provide any toxicokinetic parameters. |
| popPK | Mittapalli_2022 | irrelevant | 0 | 0 | The paper is a review of dose optimization in oncology and does not contain any kinetic parameters or mention of oxyfluorfen. |
| popPK | Mohamed_2022 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and clinical relevance of dissolution specifications for upadacitinib, not oxyfluorfen. |
| popPK | Moldoveanu_2015 | irrelevant | 0 | 0 | The paper describes a method for estimating the phase ratio in HPLC columns and does not report any toxicokinetic parameters for oxyfluorfen. |
| popPK | Muliaditan_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for monoclonal antibodies (trontinemab) in NHPs and humans, not for the herbicide oxyfluorfen. |
| PGx | Müller_1995 | not_relevant | 0 | 0 | The text is a general review of gene therapy concepts and does not mention oxyfluorfen or any specific pharmacogenomic analysis. |
| PGx | Nebert_1991 | not_relevant | 0 | 0 | The paper discusses general pharmacogenetics in cancer risk and does not mention oxyfluorfen or specific PK/PD parameters for it. |
| popPK | Nemes_2018 | irrelevant | 0 | 0 | The paper concerns sunitinib analogues for treating AML and does not mention oxyfluorfen or report any toxicokinetic parameters. |
| popPK | Nguyen_2012 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Nicholas_2021 | irrelevant | 0 | 0 | The paper focuses on silver nanoparticles (AgNP) and the AOP framework, with no mention of oxyfluorfen or its toxicokinetic parameters. |
| PGx | Nielsen_2017 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics (ABCG2) for irinotecan, not oxyfluorfen. |
| PGx | Nwabufo_2021 | not_relevant | 0 | 0 | The text is an introduction to a special issue and does not report specific pharmacogenomic findings for oxyfluorfen. |
| popPK | Nwabufo_2022 | irrelevant | 0 | 0 | The paper is a review of mass spectrometry imaging methodology and does not report specific toxicokinetic parameters for oxyfluorfen. |
| popPK | Nyman_2008 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Odediran_2024 | irrelevant | 0 | 0 | The paper is an epidemiological study on the association between dietary inflammatory index and exposure to metals (lead, cadmium, mercury) and PFAS (PFOA, PFOS), with no mention of oxyfluorfen or any toxicokinetic parameters for it. |
| PGx | Oni-Orisan_2023 | not_relevant | 0 | 0 | The paper is a general tutorial on cardiovascular pharmacogenetics and does not mention oxyfluorfen or provide any specific pharmacogenomic data for it. |
| PGx | Othman_2007 | not_relevant | 0 | 0 | The paper concerns chloro benztropine analogs and has no mention of oxyfluorfen or pharmacogenomics. |
| popPK | Ouedraogo_2022 | irrelevant | 0 | 0 | The paper focuses on the toxicokinetics and risk assessment of parabens (propylparaben, butylparaben, etc.) and does not contain any data for oxyfluorfen. |
| popPK | P_2022 | irrelevant | 0 | 0 | The paper investigates the cytotoxic effects of a plant extract on cancer cells and does not mention or report any toxicokinetic parameters for oxyfluorfen. |
| popPK | Pace_2016 | irrelevant | 0 | 0 | The paper investigates the infectivity and lethal dose of White Spot Syndrome Virus (WSSV) in crayfish, not the toxicokinetics of the chemical oxyfluorfen. |
| PGx | Pallasch_1988 | not_relevant | 0 | 0 | The paper is a general review of pharmacotherapy principles and does not mention oxyfluorfen or specific pharmacogenomic effects. |
| popPK | Papamichael_2019 | irrelevant | 0 | 0 | The paper is a review on therapeutic drug monitoring for biologic agents in immune-mediated inflammatory diseases and does not mention oxyfluorfen. |
| popPK | Papamichael_2020 | irrelevant | 0 | 0 | The paper discusses therapeutic drug monitoring of biologic drugs (e.g., infliximab, adalimumab) in inflammatory bowel disease and does not mention or report kinetic parameters for oxyfluorfen. |
| popPK | Pardridge_2023 | irrelevant | 0 | 0 | The paper reports PBPK parameters for propranolol and imipramine, not oxyfluorfen. |
| popPK | Park_2025 | irrelevant | 0 | 0 | The paper is a review of silver nanoparticle (AgNP) neurotoxicity and does not report any kinetic parameters for oxyfluorfen. |
| PGx | Patel_2015 | not_relevant | 0 | 0 | The paper is a general review of cancer pharmacogenomics and does not mention or analyze the drug oxyfluorfen. |
| popPK | Patrick_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Pelch_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Pfiffner_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for nalbuphine, not oxyfluorfen. |
| PGx | Piyawajanusorn_2021 | not_relevant | 0 | 0 | The paper is a general review of preclinical data for cancer modeling and does not mention the drug oxyfluorfen or specific pharmacogenomic effects. |
| popPK | Pleil_2008 | irrelevant | 0 | 0 | The paper is a review of exhaled breath biomarkers in environmental health and does not report any quantitative toxicokinetic parameters for oxyfluorfen. |
| popPK | Pope_2019 | irrelevant | 0 | 0 | The paper is an epidemiological study of PM2.5 mortality risk in humans and contains no data regarding oxyfluorfen or its toxicokinetics. |
| popPK | Pouillot_2022 | irrelevant | 0 | 0 | The paper reports PBPK parameters for cadmium, not oxyfluorfen. |
| PGx | Pratt_2024 | not_relevant | 0 | 0 | The paper discusses DPYD genotyping recommendations and does not report pharmacogenomic effects on PK/PD parameters for oxyfluorfen. |
| popPK | Presno_2021 | irrelevant | 0 | 0 | The paper is an economic analysis of renewable energy policy in the EU and contains no toxicokinetic data for oxyfluorfen. |
| popPK | Prybylski_2024 | irrelevant | 0 | 0 | The paper is a methodological study on predictive checks in pharmacometrics using simulated data and a psoriasis case study, with no mention of oxyfluorfen or its toxicokinetic parameters. |
| popPK | Prüss-Ustün_2019 | irrelevant | 0 | 0 | The paper is a burden of disease assessment for water, sanitation, and hygiene risks and does not contain any toxicokinetic parameters or data for oxyfluorfen. |
| popPK | Punt_2021 | irrelevant | 0 | 0 | The paper focuses on methylparaben and gallates; oxyfluorfen is not the subject of the kinetic modeling or analysis. |
| PGx | Ramsden_2019 | not_relevant | 0 | 0 | The paper discusses general CYP3A induction and study design for drug-drug interactions, not oxyfluorfen or any specific pharmacogenomic effect. |
| popPK | Ranjeva_2019 | irrelevant | 0 | 0 | The paper concerns the community dynamics of human papillomavirus (HPV) types and contains no mention of the substance oxyfluorfen or any toxicokinetic parameters. |
| popPK | Ren_2022 | irrelevant | 0 | 0 | The paper analyzes the relationship between household energy consumption and well-being in humans and contains no toxicokinetic data for oxyfluorfen. |
| popPK | Rios-Leyvraz_2024 | irrelevant | 0 | 0 | The paper is a meta-analysis regarding vitamin D intake and serum 25-hydroxyvitamin D levels, with no data or parameters for the substance oxyfluorfen. |
| PGx | Rodrigues_2025 | not_relevant | 0 | 0 | The paper is a review of PBPK modeling and drug interactions and does not mention oxyfluorfen or report any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Rodriguez-Cruz_2021 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics of γ-hydroxybutyric acid (GHB) and ethanol, not oxyfluorfen. |
| popPK | Ruiz-Garcia_2023 | irrelevant | 0 | 0 | The paper is a review on oncology exposure-response modeling and does not contain any kinetic parameters for oxyfluorfen. |
| popPK | Russo_2023 | irrelevant | 0 | 0 | The paper is a computational toxicology study modeling hepatotoxicity pathways for a broad library of chemicals using HTS data and general toxicokinetic software (httk), but it does not report specific quantitative kinetic parameters for oxyfluorfen. |
| PGx | Ryals_2007 | not_relevant | 0 | 0 | The text is a company profile for Metabolon and contains no information regarding oxyfluorfen or pharmacogenomics. |
| PGx | Sa_2019 | not_relevant | 0 | 0 | The paper focuses on gynecologic cancers and PARP inhibitors, with no mention of oxyfluorfen or its pharmacokinetics/pharmacodynamics. |
| popPK | Saldanha_2023 | irrelevant | 0 | 0 | The paper reports PBPK parameters for alpha-tocopherol (vitamin E), not oxyfluorfen. |
| popPK | Salgado_2022 | irrelevant | 0 | 0 | The paper describes a PBPK model for therapeutic antibodies (e.g., bevacizumab, trastuzumab) in humans and contains no data for oxyfluorfen. |
| popPK | Sandberg_2000 | irrelevant | 0 | 0 | The paper is a review of kidney angiotensin receptors and hypertension pathophysiology, containing no data or parameters for oxyfluorfen. |
| popPK | Santos_2022 | irrelevant | 0 | 0 | The paper is an epidemiological study on Hepatitis C and does not involve the substance oxyfluorfen. |
| popPK | Santos_2025 | irrelevant | 0 | 0 | The paper is a general review on PBPK applications in drug discovery and does not contain any specific kinetic data or parameters for oxyfluorfen. |
| PGx | Scriver_1984 | not_relevant | 0 | 0 | The paper concerns beta-thalassemia prevention and genetic screening, and does not involve oxyfluorfen or any pharmacogenomic effects on PK/PD parameters. |
| PGx | Seinen_2019 | not_relevant | 0 | 0 | The paper reviews therapeutic drug monitoring for Crohn's disease (thiopurines, anti-TNF) and does not mention oxyfluorfen. |
| PGx | Selvakumar_2022 | not_relevant | 0 | 0 | The paper studies the association between IL-6 gene polymorphisms and Coronary Artery Disease/hypertension, not the pharmacokinetic or pharmacodynamic effects of oxyfluorfen. |
| PGx | Sgonc_1995 | not_relevant | 0 | 0 | The paper focuses on genomic analysis of collagen genes in chicken scleroderma models and contains no mention of oxyfluorfen or any pharmacokinetic/pharmacodynamic effects. |
| PGx | Shevrin_2016 | not_relevant | 0 | 0 | The paper discusses genomic predictors for prostate cancer treatments (prostate cancer drugs like abiraterone/enzalutamide) and does not mention oxyfluorfen or its PK/PD parameters. |
| popPK | Shihab_2014 | irrelevant | 0 | 0 | The paper discusses pharmacokinetics of mTOR inhibitors and tacrolimus, but does not mention oxyfluorfen or provide parameters for it. |
| PGx | Shokati_2020 | not_relevant | 0 | 0 | The paper concerns the metabolism of temsirolimus, not oxyfluorfen, and does not report pharmacogenomic effects on PK/PD. |
| PGx | Sicova_2021 | not_relevant | 0 | 0 | The paper studies caffeine, not oxyfluorfen. |
| popPK | Sijtsema_2023 | irrelevant | 0 | 0 | The paper discusses radiotherapy dose-response for osteoradionecrosis and does not mention oxyfluorfen or any toxicokinetic parameters. |
| popPK | Silva_2020 | irrelevant | 0 | 0 | The paper focuses on Ochratoxin A exposure and risk assessment in children, with no mention of oxyfluorfen or its kinetic parameters. |
| popPK | Silva_2022 | irrelevant | 0 | 0 | The paper concerns PBPK modeling of betamethasone and buprenorphine in pregnant women, with no mention or data for oxyfluorfen. |
| popPK | Sivaganesan_2005 | irrelevant | 0 | 0 | The paper focuses on the UV inactivation kinetics of Cryptosporidium parvum oocysts and contains no data, parameters, or mentions of oxyfluorfen. |
| PGx | Skledar_2016 | not_relevant | 0 | 0 | The paper studies the metabolism and endocrine activity of Bisphenol S, not oxyfluorfen, and does not report pharmacogenomic effects. |
| PGx | Smolensky_1993 | not_relevant | 0 | 0 | The paper is a review of medical chronobiology and does not mention the drug oxyfluorfen or any pharmacogenomic analysis. |
| popPK | Spear_1994 | irrelevant | 0 | 0 | The paper focuses on the toxicokinetics of benzene and its metabolites in rats, with no data or parameters reported for oxyfluorfen. |
| popPK | Steenland_2004 | irrelevant | 0 | 0 | no_text gate: only 92 chars of text extracted (&lt; 400) |
| popPK | Svarstad_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Sweeney_2022 | irrelevant | 0 | 0 | The paper focuses on the PBPK modeling of perfluorohexane sulfonate (PFHxS) and does not mention oxyfluorfen. |
| PGx | Szalai_2016 | not_relevant | 0 | 0 | The paper is a systematic review of CYP450 allele frequencies in the Roma population and does not mention oxyfluorfen or report any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Takahashi_2017 | irrelevant | 0 | 0 | The paper is an epidemiological study on radiation effects on heart disease mortality in humans and contains no mention of or data for oxyfluorfen. |
| popPK | Tang_2014 | irrelevant | 0 | 0 | no_text gate: only 58 chars of text extracted (&lt; 400) |
| popPK | Tawhidul_2025 | irrelevant | 0 | 0 | The paper focuses on the epidemiological health risks of arsenic and salinity exposure in Bangladesh and contains no data or kinetic parameters for oxyfluorfen. |
| PGx | Thomas_2016 | not_relevant | 0 | 0 | The paper is a review proposing a roadmap for physiome interoperability and personalized medicine but does not report any specific pharmacogenomic effects on the PK/PD parameters of oxyfluorfen. |
| PGx | Toda-Shiraga_2025 | not_relevant | 0 | 0 | The paper studies EGFR-TKIs (gefitinib, osimertinib) in NSCLC, not the herbicide oxyfluorfen. |
| PGx | Tripathi_2025 | not_relevant | 0 | 0 | The paper reviews deutetrabenazine for Huntington's disease and does not mention oxyfluorfen or any pharmacogenomic effects on its PK/PD. |
| PGx | Triplett_1992 | not_relevant | 0 | 0 | The paper discusses the genetics of Rhizobium nodulation in legumes and is unrelated to oxyfluorfen pharmacokinetics or pharmacodynamics. |
| PGx | Turner_2015 | not_relevant | 0 | 0 | The paper is a review on systems pharmacology and does not mention oxyfluorfen or report specific pharmacogenomic effects on its PK/PD. |
| popPK | Tykocki_2013 | irrelevant | 0 | 0 | The paper discusses endovascular treatment of posterior circulation aneurysms and contains no data related to oxyfluorfen or toxicokinetic parameters. |
| popPK | Van_1984 | irrelevant | 0 | 0 | The paper investigates radioiodinated pregnenolone esters for adrenal imaging and does not report any kinetic parameters for oxyfluorfen. |
| popPK | Verdon-Roe_2006 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Vieira_2014 | not_relevant | 0 | 0 | The paper discusses PBPK modeling for four unspecified drugs and does not mention oxyfluorfen. |
| popPK | Villalaín_2023 | irrelevant | 0 | 0 | The paper studies the membrane interaction of bergamottin via molecular dynamics and does not involve oxyfluorfen or report its toxicokinetic parameters. |
| PGx | Vita_2019 | not_relevant | 0 | 0 | The paper is a review on treatment-resistant schizophrenia and discusses antipsychotics (like clozapine), but it does not mention the drug oxyfluorfen. |
| PGx | Vuletić_2021 | not_relevant | 0 | 0 | The paper reviews pharmacogenomics for Parkinson's disease (focusing on levodopa), whereas oxyfluorfen is a triazole fungicide used in agriculture and is not the subject of this study. |
| popPK | Wagner_2009 | irrelevant | 0 | 0 | The paper discusses statins in pediatric cardiology and precision medicine, containing no data, parameters, or mention of oxyfluorfen. |
| PGx | Wang_2018 | not_relevant | 0 | 0 | The paper investigates lung cancer susceptibility based on Ctnnb1 variants and environmental factors, with no mention of oxyfluorfen or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | Wernli_2016 | irrelevant | 0 | 0 | The paper is a historical review of radiation protection and dosimetry and does not contain any toxicokinetic data for oxyfluorfen. |
| popPK | Wolf_2023 | irrelevant | 0 | 0 | The paper is a global burden of disease analysis regarding water, sanitation, and hygiene, and does not report any toxicokinetic parameters for oxyfluorfen. |
| popPK | Wollin_2023 | irrelevant | 0 | 0 | The paper is a review of PFAS regulations and does not report any toxicokinetic parameters for oxyfluorfen, which is a phenylphenyl ether herbicide not a PFAS. |
| popPK | Wu_2023 | irrelevant | 0 | 0 | The paper is a review of biopharmaceutics modeling (PBBM) for oral drugs and does not contain any kinetic data or parameters for oxyfluorfen. |
| popPK | Wyss_2000 | irrelevant | 0 | 0 | The paper is a review on creatine and creatinine metabolism and contains no data or mention of oxyfluorfen. |
| popPK | Xiao_2025 | irrelevant | 0 | 0 | The paper analyzes crash injury severity for older drivers using geospatial methods and contains no toxicokinetic data for oxyfluorfen. |
| popPK | Xin_2025 | irrelevant | 0 | 0 | The paper is a network meta-analysis regarding exercise interventions and leptin levels, containing no data or parameters for oxyfluorfen. |
| PGx | Xiong_2017 | not_relevant | 0 | 0 | The paper reviews platinum-based chemotherapy in lung cancer, which is unrelated to oxyfluorfen. |
| popPK | Yan_2025 | irrelevant | 0 | 0 | The paper is an environmental economics study on carbon emissions and peer effects in rural China, containing no data for oxyfluorfen or any toxicokinetic parameters. |
| popPK | Yang_1995 | irrelevant | 0 | 0 | The paper discusses PBPK modeling for different chemical mixtures (TCE, 1,1-DCE, Kepone, CCl4) and does not mention or provide kinetic parameters for oxyfluorfen. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study on PM2.5 and cardiovascular mortality and does not report any toxicokinetic parameters for oxyfluorfen. |
| popPK | Yellepeddi_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for aspirin-triggered resolvin D1 (AT-RvD1), not oxyfluorfen. |
| popPK | Yin_2025 | irrelevant | 0 | 0 | The paper is a review of nemonoxacin, a different substance, and does not contain data for oxyfluorfen. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper is a sociological survey on rural human settlement environments and farmer well-being, containing no toxicokinetic data or mention of oxyfluorfen. |
| popPK | Zhang_2024 | relevant | 9 | 0 | The paper reports a PBPK model for oxyfluorfen in rats and humans, but specific numeric parameter values (half-lives, partition coefficients, etc.) are not present in the provided evidence. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper discusses a hypothetical anti-psoriatic drug (Drug A) in a clinical trial design context and does not contain any data or parameters for oxyfluorfen. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is a review of maternal-placental-fetal PBPK modeling generally and does not report specific quantitative kinetic parameters for oxyfluorfen. |
| PGx | Zhao_2023 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on warfarin, not oxyfluorfen. |
| popPK | Zhao_2025 | irrelevant | 0 | 0 | The paper is a review of ectopic olfactory receptors and their ligands, containing no toxicokinetic data for oxyfluorfen. |
| PGx | Zuern_2010 | not_relevant | 0 | 0 | The paper is a general review of platelet pharmacogenomics for antiplatelet drugs and does not mention oxyfluorfen. |
| popPK | de_2022 | irrelevant | 0 | 0 | The paper analyzes metallic elements in bees and does not mention oxyfluorfen or any kinetic parameters for it. |
| popPK | van_1994 | irrelevant | 0 | 0 | The paper concerns neuroendocrine markers in lung cancer and contains no toxicokinetic data for oxyfluorfen. |
| popPK | van_2011 | irrelevant | 0 | 0 | The paper is a general review of developmental pharmacokinetics principles and does not contain any specific kinetic data for oxyfluorfen. |
| PGx | van_2011 | not_relevant | 0 | 0 | The provided text is a general introduction to developmental pharmacokinetics and does not report specific pharmacogenomic effects on oxyfluorfen. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Boxyfluorfen%5D&amp;body=Drug%3A%20oxyfluorfen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_oxyfluorfen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 21:40 UTC</sub>
