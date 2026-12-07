<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Fludioxonil&quot;}]"></div>

# Fludioxonil

- **generic name:** Fludioxonil
- **T3DB:** [T3D4509](http://www.t3db.ca/toxins/T3D4509) · **PubChem:** [CID 86398](https://pubchem.ncbi.nlm.nih.gov/compound/86398)

## About

Fludioxonil is a fungicide seed treatment for control of a range of diseases including Fusarium, Rhizoctonia and Alternaria. It has a non-systemic action with long residual activity. It also inhibits transport-associated phosphorylation of glucose, reducing mycelial growth.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Organic nitriles decompose into cyanide ions both in vivo and in vitro. Consequently the primary mechanism of toxicity for organic nitriles is their production of toxic cyanide ions or hydrogen cyanide. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4509">T3DB T3D4509</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 131341-86-1</small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 12:55 | 13:23 | 0/0/0 | 0/0/0 | 0/0/0 | 216,586/6,663 | einfracz / qwen3.8-27b | 12 | 2/10 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 36 matched, 36 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pan_2025.pdf` | Pan W et al., Laboratory and field evaluation of inte…, Environmental entomology (2025) | pd | 4 | [10.1093/ee/nvaf054](https://doi.org/10.1093/ee/nvaf054) | [40577796](https://www.ncbi.nlm.nih.gov/pubmed/40577796) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-06 12:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agnusdei_2024 | irrelevant | 0 | 0 | The paper reports on the formulation of liposomes and their in vitro antifungal activity against Botrytis cinerea, providing no toxicokinetic parameters (half-life, clearance, etc.) for fludioxonil in humans or animals. |
| popPK | Akūlova_2026 | irrelevant | 0 | 0 | The paper is an exposure study reporting the binary detection of fludioxonil in human urine and its spatial associations, with no quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) reported. |
| popPK | An_2022 | irrelevant | 0 | 0 | The paper reports pesticide dissipation half-lives in Brussels sprout (plants), which is environmental fate data, not toxicokinetic parameters for humans or animals. |
| popPK | Brandhorst_2019 | irrelevant | 0 | 0 | The paper is a narrative review discussing the mechanism of action and safety concerns of fludioxonil, but it contains no quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) in the provided evidence. |
| popPK | Cesnik_2008 | irrelevant | 0 | 0 | The paper reports pesticide residue concentrations in grapes (exposure/residue monitoring), not quantitative toxicokinetic parameters for fludioxonil in a biological system. |
| popPK | Chernick_2026 | irrelevant | 0 | 0 | The paper reports qualitative observations of mitochondrial dysfunction (ATP-linked respiration changes) in zebrafish for fludioxonil, but provides no quantitative toxicokinetic parameters such as half-life, clearance, or rate constants. |
| popPK | Chmielewski_2026 | irrelevant | 0 | 0 | The paper is a dietary exposure and environmental risk assessment study reporting residue concentrations and hazard quotients, containing no toxicokinetic parameters (e.g., half-life, clearance, PBPK parameters) for fludioxonil. |
| popPK | Graiet_2022 | irrelevant | 0 | 0 | The paper reports on cytotoxicity and mechanistic toxicology (ROS, apoptosis) in in vitro cells but does not provide any quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Gross_2020 | irrelevant | 4 | 0 | The paper reports the qualitative finding that fludioxonil was eliminated below detection limits within 24h in Japanese quail, but provides no quantitative kinetic parameters such as half-life, rate constants, or specific concentration-time data in the evidence. |
| popPK | Hou_2023 | irrelevant | 0 | 0 | The paper studies the fungicidal activity of phenamacril on fungi, and fludioxonil is only mentioned as a comparator for resistance sensitivity, with no toxicokinetic parameters reported for fludioxonil in any animal or human species. |
| popPK | Huang_2023 | irrelevant | 2 | 0 | The paper reports in vitro metabolic identification and relative abundance ratios of fludioxonil metabolites in human liver microsomes, but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients, or rate constants) for the subject substance. |
| popPK | Imholt_2023 | irrelevant | 1 | 0 | The paper reports exposure and residue data (concentrations) for common voles but lacks quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants). |
| PGx | Jang_2026 | not_relevant | 0 | 0 | The paper reports fungicide resistance dynamics in a fungal pathogen (Botrytis cinerea), not the pharmacokinetics or pharmacodynamics of fludioxonil in humans or a host organism. |
| popPK | Jiang_2020 | irrelevant | 0 | 0 | The paper reports pesticide residue transfer from flowers to tea solution and risk quotients, containing no toxicokinetic parameters (half-lives, rate constants, clearance, etc.) for fludioxonil in biological systems. |
| popPK | Kundu_2025 | irrelevant | 0 | 0 | The paper describes the mechanism of action of fludioxonil in yeast (S. cerevisiae) but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for fludioxonil. |
| popPK | Lasch_2021 | irrelevant | 0 | 0 | The paper investigates in vitro toxicodynamic interactions (liver steatosis) and qualitative metabolic inhibition, but does not report quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for fludioxonil. |
| PGx | Lasch_2021 | not_relevant | 0 | 0 | The study investigates toxicokinetic and pharmacodynamic interactions between pesticide mixtures in cell lines but does not report on the impact of any human genetic variant or genotype on fludioxonil's PK or PD parameters. |
| popPK | Lawry_2017 | irrelevant | 0 | 0 | The paper investigates the molecular mechanism of action of fludioxonil in fungi (Blastomyces dermatitidis and Saccharomyces cerevisiae), focusing on protein phosphorylation pathways, and contains no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Lv_2024 | irrelevant | 0 | 0 | The paper reports on the development of a biodegradable film for agricultural use and its soil degradation/fungicidal activity, containing no toxicokinetic parameters (half-life, clearance, etc.) for fludioxonil in a biological system. |
| popPK | Medjakovic_2014 | irrelevant | 0 | 0 | The paper reports in vitro receptor binding affinities and EC50 values for endocrine disruption, not toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Orton_2011 | irrelevant | 0 | 0 | The paper reports in vitro antiandrogenic potency (IC20) for fludioxonil, which is an efficacy parameter, not a toxicokinetic parameter such as half-life, clearance, or volume of distribution. |
| popPK | Pan_2025 | irrelevant | 0 | 0 | The paper reports efficacy data (LC50/EC50) for pest control and residue levels in trees, but does not contain toxicokinetic parameters (half-life, clearance, etc.) for fludioxonil. |
| popPK | Park_2022 | irrelevant | 0 | 0 | The study is an environmental exposure and health risk assessment of pesticide residues in vegetables, reporting concentrations and hazard quotients but containing no toxicokinetic parameters for fludioxonil. |
| popPK | Picó_2018 | irrelevant | 0 | 0 | The paper is an exposure study analyzing pesticide residues in fruit and calculating dietary risk (ESTI/EDI), containing no kinetic parameters (half-life, clearance, etc.) for fludioxonil. |
| popPK | Schnabel_2021 | irrelevant | 0 | 0 | The paper reports in vitro dose-response (MIC) data for fungal pathogens, not toxicokinetic parameters (half-life, clearance, etc.) in mammals or humans. |
| popPK | Scholze_2020 | relevant | 8 | 2 | The paper applies a PBK model to fludioxonil in rats, but specific numeric kinetic parameters (like half-lives or rate constants) for fludioxonil are not explicitly listed in the provided text, likely residing in supplementary tables or derived from EFSA data. |
| popPK | Sweeney_2026 | irrelevant | 0 | 0 | The paper investigates ecotoxicological effects (nitrogen transformation) of a fludioxonil metabolite in soil, not the toxicokinetic parameters of fludioxonil itself. |
| popPK | Tankiewicz_2023 | irrelevant | 2 | 0 | The study reports pesticide permeation rates (flux) through apple peel, not toxicokinetic parameters (half-life, clearance, distribution volume) for fludioxonil in humans or animals. |
| popPK | Velki_2019 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and enzyme activity changes in earthworms, but contains no quantitative toxicokinetic parameters (half-life, rate constants, etc.) for fludioxonil. |
| popPK | Veloukas_2012 | irrelevant | 0 | 0 | The study investigates the fungicidal activity of fluopyram in vitro and on strawberries, using fludioxonil only as a comparator for cross-resistance, and reports no toxicokinetic parameters for fludioxonil. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The paper reports acute toxicity endpoints (LC50) and biological markers (enzyme activity, gene expression) but contains no quantitative toxicokinetic parameters such as half-lives, clearance, or partition coefficients. |
| popPK | Yan_2026 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Zeun_2013 | irrelevant | 0 | 0 | The paper describes the biological activity and efficacy of sedaxane, with fludioxonil only mentioned as a combination partner for resistance management, and no toxicokinetic parameters are provided. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The paper studies pyraclostrobin resistance in Botrytis cinerea and mentions fludioxonil only as a fungicide to which the isolates showed no resistance, containing no toxicokinetic parameters. |
| popPK | de_2022 | irrelevant | 0 | 0 | The paper is an exposure study quantifying seed ingestion and percentage of LD50 ingested, containing no toxicokinetic parameters such as half-life, clearance, or partition coefficients for fludioxonil. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfludioxonil%5D&amp;body=Drug%3A%20fludioxonil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_fludioxonil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
