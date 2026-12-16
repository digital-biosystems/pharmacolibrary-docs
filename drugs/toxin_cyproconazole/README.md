<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Cyproconazole&quot;}]"></div>

# Cyproconazole

- **generic name:** Cyproconazole
- **T3DB:** [T3D4492](http://www.t3db.ca/toxins/T3D4492) · **PubChem:** [CID 86132](https://pubchem.ncbi.nlm.nih.gov/compound/86132)

## About

Cyproconazole formula 360 SL is a water-based wood preservative that prevents decay from fungi in above-ground applications. It is not intended to protect wood that is in contact with the ground. Where there is the potential for insect attack, a registered insecticide should also be used.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4492">T3DB T3D4492</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 94361-06-5</small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">fish</span> | [Staal_2018_M_PQ](drugs/toxin_cyproconazole/pd_Staal_2018_M_PQ.md) | M–PQ angle ← cyproconazole · direct Emax (saturable) effect | — | Staal YCM et al., Head skeleton malformations in zebrafis…, Archives of toxicology (2018) | [10.1007/s00204-018-2320-y](https://doi.org/10.1007/s00204-018-2320-y) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 09:10 | 3:51 | 0/0/0 | 1/0/0 | 0/0/0 | 123,996/9,638 | einfracz / qwen3.8-27b | 3 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 29 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `He_2022.pdf` | He Z et al., Stereoselective toxicity, bioaccumulati…, Aquatic toxicology (Amsterd… (2022) | popPK | 8 | [10.1016/j.aquatox.2022.106330](https://doi.org/10.1016/j.aquatox.2022.106330) | [36279691](https://pubmed.ncbi.nlm.nih.gov/36279691) | The paper reports quantitative kinetic parameters (bioconcentration factor, elimination rate, LC50) for cyproconazole in zebrafish, but the specific numeric values are described qualitatively (e.g., "rapidly eliminated by 99%") or as rankings without the actual rate constants or half-lives appearing in the provided text. |
| `Kisel_2025.pdf` | Kisel M et al., Cytochrome P450 F-helix N204H mutation…, FEBS letters (2025) | pgx | 8 | [10.1002/1873-3468.70159](https://doi.org/10.1002/1873-3468.70159) | [40926739](https://www.ncbi.nlm.nih.gov/pubmed/40926739) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Jaklová_2023.pdf` | Jaklová Dytrtová J et al., Non-target biotransformation enzymes as…, Chemico-biological interact… (2023) | pgx | 7 | [10.1016/j.cbi.2023.110625](https://doi.org/10.1016/j.cbi.2023.110625) | [37422065](https://www.ncbi.nlm.nih.gov/pubmed/37422065) | metadata signals extractable PGX data (CYP19A1, PK/PD-context) |

<sub>queue written 2026-12-06 09:09 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Asma_2026 | irrelevant | 1 | 0 | The study focuses on neuro-immunotoxicity, oxidative stress, and gene expression rather than quantifying specific toxicokinetic parameters like half-life or clearance for cyproconazole. |
| popPK | Bhat_2013 | irrelevant | 0 | 0 | The paper reports transcriptional and apical benchmark dose levels (toxicodynamics/risk assessment) for liver effects, not quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for cyproconazole. |
| popPK | Buerge_2006 | irrelevant | 0 | 0 | The paper reports on environmental degradation kinetics in soil, not toxicokinetic parameters in biological organisms (humans or animals). |
| popPK | Cao_2019 | irrelevant | 0 | 0 | The paper reports developmental toxicity endpoints (LC50, mortality, malformations) but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for cyproconazole. |
| popPK | He_2021 | irrelevant | 0 | 0 | The paper investigates the stereoselective fungicidal efficacy and mechanism of action of cyproconazole in wheat and Fusarium graminearum, but does not report quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for the substance. |
| popPK | He_2022 | relevant | 8 | 0 | The paper reports quantitative kinetic parameters (bioconcentration factor, elimination rate, LC50) for cyproconazole in zebrafish, but the specific numeric values are described qualitatively (e.g., "rapidly eliminated by 99%") or as rankings without the actual rate constants or half-lives appearing in the provided text. |
| popPK | Hermsen_2012 | irrelevant | 0 | 0 | The paper is a developmental toxicity and gene expression study in zebrafish that reports qualitative pathway changes and relative potencies, but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for cyproconazole. |
| PGx | Jaklová_2023 | not_relevant | 0 | 0 | The paper investigates the interaction of triazole fungicides with zinc ions and their effect on non-target CYP enzymes in vitro, containing no human genetic variation or pharmacogenomic data regarding PK/PD parameters. |
| popPK | Kisel_2025 | irrelevant | 0 | 0 | The paper studies CYP2C9 ligand binding properties using cyproconazole as a model ligand, but reports no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for the substance. |
| PGx | Kisel_2025 | not_relevant | 1 | 2 | The study focuses on in vitro spectral binding characteristics of the CYP2C9.57 variant and does not report in vivo pharmacokinetic or pharmacodynamic parameters for cyproconazole. |
| popPK | Lv_2023 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and gene expression changes, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for cyproconazole. |
| popPK | Machado_2019 | irrelevant | 0 | 0 | The paper is an analytical method validation study that reports urinary concentrations in exposed volunteers but provides no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Marciano_2024 | irrelevant | 2 | 1 | The study reports urinary concentrations and correlations with biomarkers (exposure/outcome data) but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance) for cyproconazole. |
| popPK | Menegola_2013 | irrelevant | 0 | 0 | The study reports developmental toxicity and mixture effects in rat embryos, providing no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for cyproconazole. |
| popPK | Prouteau_2025 | irrelevant | 1 | 1 | The paper is a biomonitoring/exposure study reporting residue concentrations in bird plasma, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for cyproconazole. |
| popPK | Rösch_2016 | irrelevant | 1 | 0 | The paper reports kinetic data exclusively for epoxiconazole and prochloraz, while cyproconazole was only used in a 24-hour screening experiment without any quantitative toxicokinetic parameter estimation. |
| popPK | Rösch_2017 | irrelevant | 1 | 0 | The paper reports toxicokinetic parameters (half-lives, rate constants) for azoxystrobin, with cyproconazole serving only as a co-exposure/inhibitor agent rather than the subject of the kinetic analysis. |
| popPK | Saraiva_2018 | irrelevant | 0 | 0 | The paper reports ecotoxicological endpoints (LC50, sub-lethal effects) in freshwater invertebrates but does not provide quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for cyproconazole. |
| popPK | Staal_2018 | irrelevant | 0 | 0 | The paper reports developmental toxicity and teratogenic effects (malformations) in zebrafish, containing no toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Tamura_2013 | irrelevant | 1 | 0 | The paper reports mechanistic endpoints (liver weight, CYP2B expression) and hypertrophy outcomes rather than quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for cyproconazole. |
| popPK | Wang_2012 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) values, not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| PGx | Wang_2022 | not_relevant | 0 | 0 | The paper examines the general toxicological and endocrine-disrupting effects of triazole fungicides, but it does not report on the impact of human gene variants or genotypes on the pharmacokinetic or pharmacodynamic parameters of cyproconazole. |
| popPK | Zhang_2018 | relevant | 4 | 1 | The paper reports a qualitative elimination time frame (95% elimination within 24h) for cyproconazole in tadpoles, but lacks explicit quantitative rate constants or half-lives. |
| popPK | Zhang_2019 | relevant | 4 | 0 | The paper reports tissue distribution and bioaccumulation (qualitative ranking and relative concentrations) but provides no quantitative kinetic parameters (e.g., half-life, rate constants, partition coefficients) in the evidence. |
| popPK | van_2020 | irrelevant | 1 | 0 | The paper focuses on hazard identification and mechanism of action using in silico and in vitro methods, explicitly stating that toxicokinetic models are needed in follow-up studies, thus providing no quantitative kinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcyproconazole%5D&amp;body=Drug%3A%20cyproconazole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cyproconazole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
