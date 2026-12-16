<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Geranyl acetate&quot;}]"></div>

# Geranyl acetate

- **generic name:** Geranyl acetate
- **T3DB:** [T3D4837](http://www.t3db.ca/toxins/T3D4837) · **PubChem:** [CID 1549025](https://pubchem.ncbi.nlm.nih.gov/compound/1549025)

## About

Neryl acetate is found in cardamom. Neryl acetate is found in citrus, kumquat and pummelo peel oils, ginger, cardamon, clary sage, myrtle leaf and myrtle berries. Neryl acetate is a flavouring agent. …

- **Category:** Household Toxin, Plant Toxin, Food Toxin, Natural Toxin

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4837">T3DB T3D4837</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 105-87-3</small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Aćimović_2022_Bacterial_Concentration](drugs/toxin_geranyl_acetate/pd_A_imovi_2022_Bacterial_Concentration.md) | Bacterial Concentration ← geranyl_acetate · direct sigmoid Emax (Hill) effect | — | Aćimović M et al., Chemical Composition, Antioxidant, and…, Plants (Basel, Switzerland) (2022) | [10.3390/plants11070941](https://doi.org/10.3390/plants11070941) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 15:13 | 8:46 | 0/0/0 | 1/0/0 | 0/0/0 | 283,305/12,559 | einfracz / qwen3.8-27b | 11 | 1/10 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 29 returned
- **screened:** 8  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al-Mamun_2023 | irrelevant | 0 | 0 | The paper is a computational study (molecular docking and in silico ADMET) focusing on anti-diarrheal potentials, and contains no experimental quantitative toxicokinetic parameters (half-lives, clearance, etc.) for geranyl acetate in humans or animals. |
| popPK | Aćimović_2022 | irrelevant | 0 | 0 | The paper reports in vitro antioxidant and antimicrobial activity (MIC, time-kill kinetics) of essential oils where geranyl acetate is a component, but it provides no pharmacokinetic or toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for the substance itself. |
| popPK | Balachandra_2012 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Barboucha_2025 | irrelevant | 0 | 0 | The paper reports antimicrobial and insecticidal activities and molecular docking scores for an essential oil mixture, but contains no toxicokinetic parameters (half-life, clearance, etc.) for geranyl acetate. |
| popPK | Borrero-Landazabal_2020 | irrelevant | 0 | 0 | The paper reports LC50 and toxicity target inhibition for geranyl acetate in mosquitoes, but provides no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Brügger_2019 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50/LD90) and behavioral effects of geranyl acetate in insects, which are toxicodynamic endpoints, not toxicokinetic parameters like half-life, clearance, or partition coefficients. |
| popPK | Capelezzo_2023 | irrelevant | 0 | 0 | The paper reports an acute toxicity outcome (mortality/clinical signs) and a release assay in simulated gastric fluid, but does not provide quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for geranyl acetate in vivo. |
| popPK | Cossé_1995 | irrelevant | 0 | 0 | The paper reports electrophysiological (EAG) and olfactory response data in fruit flies, not quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for geranyl acetate. |
| popPK | Das_2023 | irrelevant | 0 | 0 | The paper is an immunology and growth study on Nile tilapia fed coriander oil; it does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for geranyl acetate. |
| popPK | Elghonemy_2025 | irrelevant | 0 | 0 | The paper focuses on the chemical composition and larvicidal activity (LC50) of essential oil components, reporting no toxicokinetic parameters for geranyl acetate. |
| popPK | Elmaidomy_2026 | irrelevant | 0 | 0 | The paper is a toxicological study on houseflies (Musca domestica) focusing on chemical composition and LC50 values, with no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) reported for geranyl acetate. |
| popPK | Han_2011 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Hernandez-Leon_2020 | irrelevant | 0 | 0 | The paper is a pharmacological study on the analgesic effects of essential oil components and contains no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for geranyl acetate. |
| PGx | Kaur_2023 | not_relevant | 0 | 0 | The paper investigates plant transcriptomics for essential oil biosynthesis, not human pharmacogenomics of geranyl acetate. |
| popPK | Kaur_2026 | irrelevant | 1 | 0 | The paper is an in silico network pharmacology and molecular docking study; Geranyl acetate is listed only as one of 39 phytochemicals, and no quantitative kinetic parameters or experimental data are provided for it. |
| popPK | Khani_2012 | irrelevant | 0 | 0 | The paper reports fumigant toxicity (LC50) of a coriander essential oil mixture against insects, containing geranyl acetate as a component, but does not provide any toxicokinetic parameters for geranyl acetate itself. |
| popPK | Khemili_2024 | irrelevant | 0 | 0 | The paper is a phytochemical analysis and biological activity study (larvicidal/antibacterial) reporting GC/MS composition and LC50/MIC values, containing no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for geranyl acetate. |
| popPK | Lee_2013 | irrelevant | 0 | 0 | The paper reports toxicity (LC50) of geranyl acetate to dust mites, not toxicokinetic parameters for a mammalian or human subject. |
| popPK | Michaelakis_2014 | irrelevant | 0 | 0 | The paper reports bioefficacy (repellency and larvicidal activity) and LC50 values against *Culex pipiens*, which are toxicological endpoints but not toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| PGx | Mukhtar_2023 | not_relevant | 0 | 0 | The paper reports that geranyl acetate is a constituent of the essential oil and its effects are studied in combination with doxorubicin, but it does not report a pharmacogenomic effect of any gene variant/genotype/phenotype on a PK or PD parameter of geranyl acetate. |
| popPK | Ohkawara_2010 | irrelevant | 0 | 0 | The paper investigates TRPV1 channel activation (pharmacology) in cell lines and explicitly states that geranyl acetate did not show TRPV1 activity, providing no toxicokinetic parameters. |
| popPK | Ohtsubo_2015 | irrelevant | 0 | 0 | The paper reports pharmacodynamic data (IC50 values for nerve conduction inhibition) rather than toxicokinetic parameters (clearance, half-life, distribution) for geranyl acetate. |
| popPK | Pandey_2013 | irrelevant | 0 | 0 | The paper reports LC50 values (toxicity/efficacy) for mosquito larvae, which are outcome measures and not quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Plata-Rueda_2020 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) and sublethal effects (behavior, respiration) in insects, containing no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for geranyl acetate. |
| popPK | Sadeghi_2021 | irrelevant | 0 | 0 | The paper reports insecticidal activity and phytochemical composition of an essential oil, with geranyl acetate appearing only as a component, and contains no quantitative toxicokinetic parameters for geranyl acetate itself. |
| popPK | Trusek-Holownia_2007 | irrelevant | 0 | 0 | The paper reports synthesis reaction kinetics (enzymatic production) of geranyl acetate, not toxicokinetic parameters of its disposition in biological systems. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgeranyl_acetate%5D&amp;body=Drug%3A%20geranyl_acetate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_geranyl_acetate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
