<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Coumaphos&quot;}]"></div>

# Coumaphos

- **generic name:** Coumaphos
- **T3DB:** [T3D4489](http://www.t3db.ca/toxins/T3D4489) · **PubChem:** [CID 2871](https://pubchem.ncbi.nlm.nih.gov/compound/2871)
- **groups:** experimental, vet_approved

## About

Coumaphos is a nonvolatile, fat-soluble phosphorothioate with ectoparasiticide properties: it kills insects and mites. It is well known by a variety of brand names as a dip or wash, used on farm and domestic animals to control ticks, mites, flies and fleas.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Coumaphos is a cholinesterase or acetylcholinesterase (AChE) inhibitor. A cholinesterase inhibitor (or 'anticholinesterase') suppresses the action of acetylcholinesterase. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4489">T3DB T3D4489</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 56-72-4 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:3903">ChEBI 3903</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Xiao_2025_CYP9Q2](drugs/toxin_coumaphos/pd_Xiao_2025_CYP9Q2.md) | CYP9Q2 expression biomarker turnover ← coumaphos | — | Xiao X et al., Unveiling Molecular Mechanisms Mediatin…, Journal of agricultural and… (2025) | [10.1021/acs.jafc.4c10195](https://doi.org/10.1021/acs.jafc.4c10195) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Xiao_2025_AChE](drugs/toxin_coumaphos/pd_Xiao_2025_AChE.md) | acetylcholinesterase activity biomarker turnover ← coumaphos-oxon | — | Xiao X et al., Unveiling Molecular Mechanisms Mediatin…, Journal of agricultural and… (2025) | [10.1021/acs.jafc.4c10195](https://doi.org/10.1021/acs.jafc.4c10195) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 06:38 | 12:51 | 0/0/0 | 1/1/0 | 0/0/0 | 309,248/9,561 | einfracz / qwen3.8-27b | 14 | 1/13 | 14/0 | 0 |

## Coverage

- **PubMed hits:** 73 matched, 58 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hoppin_2009.pdf` | Hoppin JA et al., Pesticide use and adult-onset asthma am…, The European respiratory jo… (2009) | pd | 5 | [10.1183/09031936.00005509](https://doi.org/10.1183/09031936.00005509) | [19541724](https://www.ncbi.nlm.nih.gov/pubmed/19541724) | metadata signals extractable PD data (exposure-response) |

<sub>queue written 2026-12-06 06:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Arthur_1983 | irrelevant | 0 | 0 | The paper reports LD50 (toxicity) values, not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| PGx | Bahreini_2025 | not_relevant | 0 | 0 | The paper discusses resistance to amitraz and pyrethroids in mites, not pharmacogenomic effects on the PK/PD of coumaphos. |
| popPK | Baker_1980 | irrelevant | 0 | 0 | The paper reports only acute oral LD50 values for sheep and does not provide quantitative toxicokinetic parameters such as half-life, clearance, or rate constants for coumaphos. |
| popPK | Benito-Murcia_2024 | irrelevant | 0 | 0 | The paper reports lethal doses (LC50, LDD50) and biomarker responses, which are toxicodynamic endpoints, and contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for coumaphos. |
| popPK | Bickerton_2023 | irrelevant | 0 | 0 | The paper reports dose-response mortality data (LC50) for ticks, not toxicokinetic parameters (rates, half-lives, partition coefficients) for coumaphos. |
| popPK | Bisht_2021 | irrelevant | 0 | 0 | The paper is a comparative resistance study using LC50 and resistance ratios (dose-response/susceptibility metrics), not toxicokinetic parameters like half-life, clearance, or partition coefficients. |
| PGx | Chen_2023 | not_relevant | 0 | 0 | The paper identifies detoxification genes and their expression changes in response to coumaphos in insects but does not report specific gene variant-associated changes in pharmacokinetic or pharmacodynamic parameters (e.g., AUC, Vd, EC50). |
| popPK | Cossio-Bayugar_2002 | irrelevant | 0 | 0 | The study measures resistance mechanisms (LC50, esterase activity, duplication rates) rather than quantitative toxicokinetic parameters (e.g., clearance, half-life) for coumaphos. |
| PGx | Costa-Júnior_2016 | not_relevant | 0 | 0 | The study investigates the efficacy of plant essential oils against ticks with different resistance phenotypes to coumaphos, rather than how human gene variants affect the pharmacokinetics or pharmacodynamics of coumaphos itself. |
| popPK | Dai_2017 | irrelevant | 0 | 0 | The paper reports acute toxicity endpoints (LC50/LD50) rather than quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Engel_2017 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting hazard ratios for breast cancer risk associated with insecticide use, containing no quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for coumaphos. |
| popPK | Fišerová_2021 | irrelevant | 1 | 0 | The paper reports a biomonitoring study analyzing pesticide metabolites in urine, providing exposure concentrations rather than pharmacokinetic parameters like half-life or clearance. |
| popPK | Garrido_2013 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Göen_2017 | irrelevant | 0 | 0 | The paper is an exposure/biomonitoring study measuring urinary metabolite levels in response to diet, providing no quantitative toxicokinetic parameters (half-life, rate constants, etc.) for coumaphos. |
| PGx | Hernández-Rodríguez_2025 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on amitraz resistance, not coumaphos. |
| popPK | Hoppin_2009 | irrelevant | 0 | 0 | no_text gate: only 88 chars of text extracted (&lt; 400) |
| popPK | Jonsson_2007 | irrelevant | 0 | 0 | The paper reports acaricide susceptibility (LC50/LC99) in ticks, which are toxicodynamic endpoints, not toxicokinetic parameters for coumaphos. |
| popPK | Kast_2023 | irrelevant | 0 | 0 | The paper reports toxicity outcomes (mortality/emergence rates) and residue concentrations in wax, but contains no quantitative toxicokinetic parameters (e.g., half-life, rate constants, clearance) for coumaphos. |
| popPK | Kitchin_1989 | irrelevant | 0 | 0 | The paper is a toxicological study on carcinogenesis promotion in rats, and coumaphos is used only as a noncarcinogenic control substance; no quantitative toxicokinetic parameters for coumaphos are reported. |
| popPK | Kumar_2021 | irrelevant | 0 | 0 | The study reports resistance ratios (RR50) and mortality data for ticks, which are toxicodynamic endpoints, not quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for coumaphos. |
| popPK | Kunz_1995 | irrelevant | 0 | 0 | The paper reports insecticide resistance levels (LD50 ratios) in horn flies, which is a toxicological susceptibility/end-point study, not a toxicokinetic study providing parameters like half-life, clearance, or partition coefficients for coumaphos. |
| popPK | Lasheras_2021 | irrelevant | 0 | 0 | The paper reports residue concentrations in honey (environmental exposure) and dietary risk assessment, but contains no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for coumaphos. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper reports toxicological outcomes (LC50, gene expression) but does not provide quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Maggi_2009 | irrelevant | 0 | 0 | The paper reports LC50 values (toxicity/resistance) for *Varroa destructor*, which is an acute toxicity or susceptibility endpoint, not a toxicokinetic parameter (half-life, rate constant, etc.) for the mite or humans. |
| popPK | Maggi_2011 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Marsky_2024 | not_relevant | 0 | 0 | The paper reports on pesticide resistance (amitraz) in a mite species, not pharmacogenomic effects on coumaphos pharmacokinetics or pharmacodynamics. |
| popPK | Martínez-Ibañez_2023 | irrelevant | 0 | 0 | The paper reports discriminant doses and lethal concentrations (LC50/LC99) for resistance identification, which are toxicodynamic/end-point parameters, not toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Martínez-Ibañez_2025 | irrelevant | 0 | 0 | The paper reports susceptibility/resistance (LC50) in ticks, which is an efficacy/toxicity endpoint, not a toxicokinetic parameter (half-life, clearance, partition coefficient, etc.). |
| popPK | Miller_2001 | irrelevant | 0 | 0 | The paper reports LC50 values for resistance characterization in ticks, which are toxicodynamic/efficacy metrics, not toxicokinetic parameters (half-life, clearance, partition coefficients). |
| popPK | Miller_2005 | irrelevant | 0 | 0 | The paper reports dose-response resistance ratios (LC50, RR) for ticks, not quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Miller_2008 | irrelevant | 2 | 0 | The paper reports LC50 values and AChE inhibition time constants (pharmacodynamics/efficacy) rather than toxicokinetic parameters like clearance, half-life, or volume of distribution, and the specific numeric values for these kinetic-like metrics are not explicitly provided in the evidence. |
| popPK | Miller_2013 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Parks_2021 | irrelevant | 0 | 0 | The paper is an epidemiological cohort study examining the association between pesticide use (including coumaphos) and the risk of shingles, reporting hazard ratios rather than any toxicokinetic parameters. |
| popPK | Perez-Cobo_2022 | irrelevant | 0 | 0 | no_text gate: only 132 chars of text extracted (&lt; 400) |
| popPK | Petit_2026 | irrelevant | 0 | 0 | The paper reports LC50 values (toxicity), not toxicokinetic parameters like half-life, clearance, or rate constants. |
| popPK | Qader_2021 | irrelevant | 0 | 0 | The paper develops an analytical sensor for the coumaphos metabolite chlorferron and reports electrochemical and analytical performance parameters (LOD, linear range, recovery), but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for coumaphos itself. |
| popPK | Ravindran_2018 | irrelevant | 0 | 0 | The paper reports in vitro toxicity data (LC50, mortality) for ticks, which are toxicodynamic efficacy parameters, not toxicokinetic parameters (ADME). |
| popPK | Reid_2020 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) data for coumaphos in bumblebees, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants). |
| PGx | Rinkevich_2015 | not_relevant | 2 | 5 | The paper studies insecticide toxicity in honey bees (animal model), not the pharmacokinetics or pharmacodynamics of coumaphos in humans, and coumaphos is used as a synergist for phenothrin rather than being the primary drug of study for human PK/PD. |
| popPK | Robbins_2025 | irrelevant | 1 | 0 | The paper is an analytical method validation and exposure assessment study for coumaphos metabolite (CHMC) in urine, reporting concentrations but no kinetic parameters like half-life, clearance, or rate constants. |
| popPK | Rodriguez-Vivas_2021 | irrelevant | 0 | 0 | The study reports resistance phenotypes and prevalence in ticks, not toxicokinetic parameters for coumaphos. |
| popPK | Rodríguez-Vivas_2014 | irrelevant | 0 | 0 | The paper reports resistance ratios (toxicodynamics/toxicity) in ticks, not toxicokinetic parameters for coumaphos. |
| popPK | Rodríguez-Vivas_2024 | irrelevant | 0 | 0 | The paper reports acute toxicological response (LC50) for ticks, not toxicokinetic parameters (half-life, clearance, etc.) for coumaphos. |
| popPK | Rodríguez-Vivas_2026 | irrelevant | 0 | 0 | The study reports LC50 values for ticks (Rhipicephalus microplus), not toxicokinetic parameters for coumaphos in mammals or humans. |
| popPK | Shmidl_1982 | irrelevant | 1 | 0 | The paper reports acute toxicity (LD50/LC50) and cholinesterase inhibition data but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Sorucu_2025 | irrelevant | 0 | 0 | The paper reports toxicity and resistance data for flumethrin in Varroa destructor mites, with coumaphos mentioned only as a comparator in the introduction. |
| popPK | St_2024 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50/LC50) data for coumaphos in small hive beetles and honey bees, but contains no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | St_2026 | irrelevant | 0 | 0 | The paper focuses on the acute toxicity (LD50) and electrophysiology of isoxazoline insecticides, with coumaphos serving only as a historical comparator for resistance. |
| popPK | St_2026_2 | irrelevant | 0 | 0 | The paper reports LD50 values (toxicity/lethality) rather than quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Upadhaya_2020 | irrelevant | 0 | 0 | The paper reports resistance factors (LC50 ratios) for coumaphos in ticks, which is a toxicity/potency measure, not a toxicokinetic parameter like half-life or rate constant. |
| popPK | Xiao_2025 | irrelevant | 1 | 0 | The paper focuses on molecular mechanisms of detoxification and inhibition (toxicodynamics) and reports no quantitative toxicokinetic parameters (half-life, clearance, etc.). |
| popPK | Xu_2009 | irrelevant | 0 | 0 | The paper reports immunoassay characteristics (IC50, QSAR) for antibody recognition, which are analytical parameters, not biological toxicokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcoumaphos%5D&amp;body=Drug%3A%20coumaphos%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_coumaphos%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
