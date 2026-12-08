<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Iprodione&quot;}]"></div>

# Iprodione

- **generic name:** Iprodione
- **T3DB:** [T3D3866](http://www.t3db.ca/toxins/T3D3866) · **PubChem:** [CID 37517](https://pubchem.ncbi.nlm.nih.gov/compound/37517)

## About

Iprodione is a hydantoin fungicide. It is used on crops affected by Botrytis bunch rot, Brown rot, Sclerotinia and other fungal diseases in plants. It is currently applied in a variety of crops: fruit, vegetables, ornamental trees and scrubs and on lawns. …

- **Category:** Pesticide, Food Toxin, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3866">T3DB T3D3866</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 36734-19-7 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:28909">ChEBI 28909</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Zhang_2025_Fungicidal_activity](drugs/toxin_iprodione/pd_Zhang_2025_Fungicidal_activity.md) | Fungicidal activity biomarker turnover ← iprodione | — | Zhang J et al., Application of Comb-Type Fluorocarbon P…, Molecules (Basel, Switzerla… (2025) | [10.3390/molecules30204034](https://doi.org/10.3390/molecules30204034) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 13:53 | 10:35 | 0/0/0 | 0/1/0 | 0/0/0 | 224,914/8,249 | einfracz / qwen3.8-27b | 5 | 3/2 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 41 matched, 41 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lai_2021.pdf` | Lai Q et al., Toxicity effects of procymidone, iprodi…, Chemosphere (2021) | popPK | 8 | [10.1016/j.chemosphere.2021.129577](https://doi.org/10.1016/j.chemosphere.2021.129577) | [33465616](https://pubmed.ncbi.nlm.nih.gov/33465616) | The paper reports BCF values (kinetic parameters) for iprodione in zebrafish, but the full time-course kinetic data (uptake/elimination rate constants) required to fully characterize the kinetics are likely in figures or supplementary material not provided. |
| `Duan_2026.pdf` | Duan X et al., Biological activity of seven fungicides…, Plant disease (2026) | pd | 4 | [10.1094/PDIS-05-26-1060-RE](https://doi.org/10.1094/PDIS-05-26-1060-RE) | [42950227](https://www.ncbi.nlm.nih.gov/pubmed/42950227) | metadata signals extractable PD data (EC50) |
| `Lassalle_2014.pdf` | Lassalle Y et al., Ultraviolet-vis degradation of iprodion…, Journal of chromatography. A (2014) | pd | 4 | [10.1016/j.chroma.2014.10.051](https://doi.org/10.1016/j.chroma.2014.10.051) | [25456592](https://www.ncbi.nlm.nih.gov/pubmed/25456592) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-07 13:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Andrioli_2021 | irrelevant | 0 | 0 | The study focuses on genotoxicity and oxidative stress endpoints in a cell line, reporting no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Bitar_2019 | irrelevant | 0 | 0 | The paper describes an analytical method (sol-gel polymer synthesis) for detecting iprodione in wine, reporting no toxicokinetic parameters for humans or animals. |
| popPK | Blystone_2009 | irrelevant | 0 | 0 | The paper reports toxicodynamic endpoints (hormones, organ weights, receptor binding) but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for iprodione. |
| popPK | Callens_2005 | irrelevant | 0 | 0 | The paper is an agronomic field efficacy study comparing fungicide products, and iprodione is only mentioned as a standard comparator, with no toxicokinetic parameters reported. |
| popPK | Carneiro_2020 | irrelevant | 0 | 0 | The paper reports cytotoxic effects and gene expression changes in honey bees but provides no quantitative toxicokinetic parameters (half-life, rate constants, etc.) for iprodione. |
| popPK | Conolly_2017 | irrelevant | 1 | 0 | The paper uses iprodione only for a toxic equivalence calculation within a qAOP for population effects and does not report any quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for iprodione. |
| popPK | Dierickx_2004 | irrelevant | 0 | 0 | The paper reports cytotoxicity and mechanism of action in cells, but contains no quantitative toxicokinetic parameters (such as clearance, half-life, or partition coefficients) for iprodione. |
| popPK | Drouillet-Pinard_2011 | irrelevant | 0 | 0 | The paper is an exposure assessment study reporting pesticide residue levels and risk, containing no toxicokinetic parameters for iprodione. |
| popPK | Duan_2026 | irrelevant | 0 | 0 | The paper evaluates the fungicidal activity of iprodione against a fungus in vitro and in the field, reporting no toxicokinetic parameters for the substance. |
| popPK | Elgueta_2017 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Freeman_2016 | irrelevant | 0 | 0 | This is a dietary exposure and risk assessment study that compares intake estimates to ADIs, containing no kinetic parameters (half-life, clearance, etc.) for iprodione. |
| popPK | Gadeva_2008 | irrelevant | 0 | 0 | The paper reports genotoxic effects (chromosomal aberrations, micronuclei) in plant cells and contains no toxicokinetic parameters for iprodione. |
| popPK | Haith_2003 | irrelevant | 0 | 0 | The paper focuses on environmental modeling of pesticide runoff and aquatic toxicity thresholds (LC50), containing no toxicokinetic parameters for iprodione. |
| PGx | Halwachs_2014 | not_relevant | 0 | 0 | The study investigates the effect of iprodione as an AhR agonist on the expression and activity of the ABCG2 transporter in an in vitro model, rather than how a human genetic variant affects the pharmacokinetics or pharmacodynamics of iprodione. |
| popPK | Harnly_2009 | irrelevant | 0 | 0 | The paper reports an association between agricultural application of iprodione and its concentration in household dust, which is an exposure study without any toxicokinetic parameters (e.g., half-life, clearance, partition coefficients for tissue) for the substance itself. |
| popPK | Hyland_2019 | irrelevant | 0 | 0 | The paper is an exposure/diet intervention study where iprodione was not detected in participants, so no toxicokinetic parameters (half-life, clearance, etc.) are reported for the substance. |
| PGx | Kuhnert_2020 | not_relevant | 0 | 0 | The paper studies the effect of pesticides on transporter activity in a cell line, not a pharmacogenomic effect of a gene variant on a PK/PD parameter of iprodione. |
| popPK | Lai_2021 | relevant | 8 | 2 | The paper reports BCF values (kinetic parameters) for iprodione in zebrafish, but the full time-course kinetic data (uptake/elimination rate constants) required to fully characterize the kinetics are likely in figures or supplementary material not provided. |
| popPK | Lassalle_2014 | irrelevant | 0 | 0 | The paper focuses on photodegradation in water and in vitro toxicity of photoproducts, containing no in vivo toxicokinetic parameters for iprodione in animals or humans. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper reports antimicrobial activity (EC50) of new compounds in fungi and bacteria, using iprodione only as a comparative reference, and contains no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for iprodione in any animal or human model. |
| popPK | Lorenzin_2007 | irrelevant | 0 | 0 | The paper reports dietary exposure and residue concentrations in food, not toxicokinetic parameters such as half-life or clearance. |
| popPK | Matsumoto_2009 | irrelevant | 0 | 0 | The paper reports acute and subchronic toxicity endpoints (LC50, brood reduction) rather than quantitative toxicokinetic parameters like half-life, clearance, or partition coefficients. |
| popPK | Mitidiero_2021 | irrelevant | 0 | 0 | The paper reports embryotoxic effects and an LC50 value for Rovral (iprodione) in chicken embryos, but it does not contain any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients, or rate constants). |
| popPK | Nougadère_2012 | irrelevant | 0 | 0 | The paper is a total diet study reporting pesticide residue levels and chronic dietary exposure assessments, containing no toxicokinetic parameters (half-life, clearance, etc.) for iprodione. |
| popPK | Perez-Carreon_2009 | irrelevant | 0 | 0 | The paper is a medium-term carcinogenicity study evaluating tumor promotion effects in rats, reporting no kinetic parameters (half-life, clearance, etc.) for iprodione. |
| popPK | Petitjean_2024 | irrelevant | 0 | 0 | The study investigates the cytotoxic effects of a pesticide mixture (including iprodione) in vitro but does not report quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for iprodione. |
| popPK | Poulsen_2007 | irrelevant | 0 | 0 | The paper is a food residue and dietary exposure study that measures pesticide concentrations in grapes, not toxicokinetic parameters (half-life, clearance, etc.) for iprodione. |
| popPK | Pugliese_2004 | irrelevant | 0 | 0 | The paper evaluates pesticide residue reduction on food products (nectarines) via washing treatments and reports no in vivo toxicokinetic parameters for iprodione. |
| popPK | Sabbioni_1990 | irrelevant | 0 | 0 | The paper reports that no hemoglobin adducts were found for iprodione, providing a qualitative negative result rather than any quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Schnabel_2021 | irrelevant | 0 | 0 | The paper investigates fungicide sensitivity (MIC) in fungal isolates, not toxicokinetic parameters for iprodione. |
| popPK | Szpyrka_2015 | irrelevant | 0 | 0 | This is a consumer exposure and residue risk assessment study that reports intake as a percentage of ADI, containing no toxicokinetic parameters (half-lives, clearance, partition coefficients, etc.) for iprodione. |
| popPK | Veloukas_2012 | irrelevant | 0 | 0 | The paper focuses on the biological activity of fluopyram against fungi, and iprodione is mentioned only as a comparator fungicide in cross-resistance assays with no toxicokinetic data. |
| popPK | Vincelli_2004 | irrelevant | 0 | 0 | The paper is a computer simulation of fungicide runoff in surface water and does not report any toxicokinetic parameters (e.g., half-life, clearance, partition coefficients in biological tissues) for iprodione in living organisms. |
| popPK | Vinuesa_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Wang_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Washington_2004 | irrelevant | 0 | 0 | The paper reports cytotoxicity and gene induction data in vitro, which are toxicodynamic endpoints, and does not provide any quantitative toxicokinetic parameters (e.g., half-life, clearance, or partition coefficients) for iprodione. |
| popPK | Wittke_2001 | irrelevant | 0 | 0 | The paper describes an analytical method for measuring 3,5-dichloroaniline as a metabolic marker for iprodione exposure but reports only urinary concentrations and method validation data, not toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for iprodione itself. |
| popPK | Wolf_1999 | irrelevant | 0 | 0 | The paper reports developmental toxicity outcomes (reproductive malformations) in rats but contains no quantitative toxicokinetic parameters (half-lives, rate constants, partition coefficients, etc.) for iprodione. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper focuses on the physicochemical formulation stability and fungicidal efficacy (EC50) of iprodione suspension concentrates, containing no toxicokinetic data such as half-life, clearance, or absorption rates. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The paper focuses on fungicide resistance in Botrytis cinerea and mentions iprodione only as a comparator where resistance was not observed, providing no toxicokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Biprodione%5D&amp;body=Drug%3A%20iprodione%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_iprodione%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
