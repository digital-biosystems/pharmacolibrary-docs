<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Synthetic toxins&quot;,&quot;href&quot;:&quot;toxins/SYN.md&quot;},{&quot;label&quot;:&quot;Guaiacol&quot;}]"></div>

# Guaiacol

- **generic name:** Guaiacol
- **T3DB:** [T3D4576](http://www.t3db.ca/toxins/T3D4576) · **PubChem:** [CID 460](https://pubchem.ncbi.nlm.nih.gov/compound/460)
- **groups:** approved

## About

Guaiacol is a phenolic compound with a methoxy group and is the monomethyl ether of catechol. Guaiacol is readily oxidized by the heme iron of peroxidases including the peroxidase of cyclooxygenase (COX) enzymes. It therefore serves as a reducing co-substrate for COX reactions. …

- **Category:** Synthetic Toxin
- **Sources and uses:** Guaiacol is a phenolic natural product first isolated from Guaiac resin and the oxidation of lignin. It is a yellowish aromatic oil that is now commonly derived from guaiacum or wood creosote. …
- **Detected in:** blood

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4576">T3DB T3D4576</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 1990-05-01 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:28591">ChEBI 28591</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Kuge_2003_reference](drugs/toxin_guaiacol/Guaiacol_Kuge2003_reference.md) | — | 1-compartment (no model) | 0 | Kuge T et al., Wood creosote, the principal active ing…, Pharmacotherapy (2003) | [10.1592/phco.23.14.1391.31940](https://doi.org/10.1592/phco.23.14.1391.31940) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 18:35 | 15:05 | 0/1/0 | 0/0/0 | 0/0/0 | 255,965/10,793 | einfracz / qwen3.8-27b | 30 | 4/13 | 30/0 | 0 |

## Coverage

- **PubMed hits:** 109 matched, 109 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kuge_2003.pdf` | Kuge T et al., Wood creosote, the principal active ing…, Pharmacotherapy (2003) | popPK | 10 | [10.1592/phco.23.14.1391.31940](https://doi.org/10.1592/phco.23.14.1391.31940) | [14620385](https://pubmed.ncbi.nlm.nih.gov/14620385) | The paper reports the pharmacokinetic study of guaiacol in humans, but the specific numeric parameter values (half-life, clearance, etc.) are not explicitly listed in the provided text excerpt. |
| `Ogata_1995.pdf` | Ogata N et al., Pharmacokinetics of wood creosote: gluc…, Pharmacology (1995) | popPK | 10 | [10.1159/000139335](https://doi.org/10.1159/000139335) | [7501706](https://pubmed.ncbi.nlm.nih.gov/7501706) | The paper reports quantitative pharmacokinetic parameters (Cmax, urinary recovery) for guaiacol in humans. |
| `Chowdhary_2022.pdf` | Chowdhary AB et al., Metsulfuron-methyl induced physiologica…, Pesticide biochemistry and… (2022) | pd | 5 | [10.1016/j.pestbp.2022.105276](https://doi.org/10.1016/j.pestbp.2022.105276) | [36464335](https://www.ncbi.nlm.nih.gov/pubmed/36464335) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-07 18:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdel-Aty_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Abe_2019 | not_relevant | 0 | 0 | The paper reports on yeast fermentation for brewing, specifically focusing on flavor compound production (isoamyl alcohol, 4-vinyl guaiacol), and does not address human pharmacogenomics, drug metabolism, or PK/PD parameters. |
| PGx | Alp_2022 | not_relevant | 0 | 0 | The paper focuses on plant physiology and proteomics in barley under stress, not human pharmacogenomics or guaiacol as a drug. |
| PGx | Amini_2021 | not_relevant | 0 | 0 | The paper is about plant biology (chickpea cold stress) and mentions guaiacol only as a substrate for enzyme assays (guaiacol peroxidase), not as a drug subject to pharmacogenomic analysis. |
| PGx | Ansari_2019 | not_relevant | 0 | 0 | The paper is about plant physiology (muskmelon) under drought stress and does not involve human pharmacogenomics or the drug guaiacol. |
| popPK | Arkhipov_2025 | irrelevant | 0 | 0 | The paper reports micelle-water partition coefficients for chemical solubilization in a test tube, which are physicochemical parameters rather than biological toxicokinetic parameters for guaiacol. |
| PGx | Banerjee_2023 | not_relevant | 0 | 0 | The paper discusses guaiacol peroxidase activity in rice plants treated with a bacteria strain, which is unrelated to human pharmacogenomics or drug PK/PD. |
| PGx | Batnini_2020 | not_relevant | 0 | 0 | The paper studies plant pathophysiology and the enzyme guaiacol peroxidase, not the pharmacokinetics or pharmacodynamics of the drug guaiacol in humans. |
| PGx | Biju_2021 | not_relevant | 0 | 0 | The paper discusses the effects of silicon on drought stress in lentil plants and mentions guaiacol peroxidase as an enzyme in the antioxidant cycle, but it does not report a pharmacogenomic effect on the pharmacokinetic or pharmacodynamic parameters of guaiacol as a drug. |
| PGx | Bitarishvili_2023 | not_relevant | 0 | 0 | The paper studies guaiacol peroxidase enzyme activity in barley plants under cadmium stress, not the pharmacokinetics or pharmacodynamics of guaiacol as a drug in humans. |
| popPK | Dazy_2009 | irrelevant | 0 | 0 | The paper studies heavy metal stress in a plant species where guaiacol peroxidase is an antioxidant enzyme, not the toxicokinetics of guaiacol as a substance. |
| popPK | Ebrahimzadeh_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Fujisawa_2000 | irrelevant | 0 | 0 | The paper investigates radical chemistry and cytotoxicity of eugenol-related compounds in vitro and does not report any toxicokinetic parameters for guaiacol. |
| PGx | Gaur_2021 | not_relevant | 0 | 0 | The study is a plant physiology investigation into copper toxicity and is unrelated to human pharmacogenomics or pharmacokinetics of guaiacol. |
| popPK | Ghosh_2023 | irrelevant | 0 | 0 | The paper is an in silico study focusing on molecular docking and ADMET predictions for glioblastoma, and 4-ethylguaiacol is mentioned only as a related polyphenol with binding affinity, not providing toxicokinetic parameters for guaiacol itself. |
| PGx | Gomez_2021 | not_relevant | 0 | 0 | The paper studies cadmium stress and guaiacol peroxidase enzyme activity in wheat, not the pharmacokinetics or pharmacodynamics of guaiacol as a drug in humans. |
| popPK | Hafenstine_2019 | irrelevant | 0 | 0 | The paper describes photocatalytic polymerization of guaiacol in a chemical engineering context and reports no toxicokinetic parameters. |
| PGx | He_2014 | not_relevant | 0 | 0 | The paper studies plant physiology and nitric oxide effects on rice under cadmium stress, not human pharmacogenomics or the PK/PD of the drug guaiacol. |
| PGx | Hussain_2023 | not_relevant | 0 | 0 | The paper discusses plant biology and resistance to Fusarium wilt, focusing on the phenylpropanoid pathway, and does not involve human pharmacogenomics or drug metabolism. |
| PGx | Kalisz_2019 | not_relevant | 0 | 0 | The paper studies plant physiology and antioxidant metabolism in sage cultivars, not human pharmacogenomics or the pharmacokinetics/pharmacodynamics of a drug. |
| popPK | Ketelaars_1979 | irrelevant | 0 | 0 | no_text gate: only 107 chars of text extracted (&lt; 400) |
| popPK | Kováčik_2011 | irrelevant | 0 | 0 | The paper studies the physiological effects of acid rain on plants and lichens, where guaiacol is mentioned only as a substrate for guaiacol-peroxidase, not as a substance undergoing toxicokinetic analysis. |
| PGx | Lemańczyk_2026 | not_relevant | 0 | 0 | The paper analyzes plant defense enzymes (including guaiacol peroxidase) in wheat against rust, not the pharmacokinetics or pharmacodynamics of the drug guaiacol in humans. |
| popPK | Martiz_2022 | irrelevant | 0 | 0 | The paper studies isoeugenol (a derivative) and guaiacol is only mentioned as a precursor, with no kinetic parameters reported for guaiacol itself. |
| popPK | Mohan_2012 | irrelevant | 0 | 0 | The paper studies aluminum stress in barley and uses guaiacol only as a substrate for peroxidase enzyme activity assays, not as a subject substance for toxicokinetic parameter extraction. |
| PGx | Nejadsadeghi_2014 | not_relevant | 0 | 0 | The paper studies cold stress responses in wheat plants, not pharmacogenomics of guaiacol in humans. |
| PGx | Nogueirol_2015 | not_relevant | 0 | 0 | The paper studies plant biology (tomato genotypes) and oxidative stress enzymes (guaiacol peroxidase), not the pharmacokinetics or pharmacodynamics of guaiacol as a drug in humans. |
| popPK | Onyena_2025 | irrelevant | 0 | 0 | The study investigates the effects of PAHs on benthic macroinvertebrates and uses guaiacol only as a substrate for the oxidative stress biomarker guaiacol peroxidase (GPx), not as the subject substance for toxicokinetic analysis. |
| popPK | Osterhout_1939 | irrelevant | 0 | 0 | The paper studies the effect of guaiacol on ion mobilities and partition coefficients in Nitella cells, not the toxicokinetics of guaiacol itself. |
| popPK | Osterhout_1939_2 | irrelevant | 0 | 0 | The paper investigates the electrophysiological effects of guaiacol on ion mobility and membrane potential in plant cells (Nitella), not toxicokinetic parameters like half-life or clearance. |
| popPK | Osterhout_1943 | irrelevant | 0 | 0 | The paper focuses on the "potassium effect" in Nitella and nitrobenzene, mentioning guaiacol only as an additive that lessens the effect, without reporting any kinetic parameters for guaiacol. |
| PGx | Patel_2021 | not_relevant | 0 | 0 | The paper investigates silicon-mediated drought tolerance in plants and mentions guaiacol peroxidase activity, but does not report any pharmacokinetic or pharmacodynamic effects of guaiacol on humans or involve human gene variants. |
| popPK | Pollicelli_2026 | irrelevant | 0 | 0 | The paper studies lead and zinc stress in plants, and guaiacol is only mentioned as part of "guaiacol peroxidase" (an enzyme), not as a substance being dosed for kinetic parameter measurement. |
| popPK | Prachayasittikul_2017 | irrelevant | 0 | 0 | The paper focuses on the physicochemical properties of P-glycoprotein interacting compounds and does not report any quantitative toxicokinetic parameters for guaiacol. |
| popPK | Qu_1990 | irrelevant | 2 | 5 | The paper reports pharmacokinetic parameters for salicylic acid (a metabolite) following administration of guaiacol acetylsalicylate, not guaiacol itself, and no specific kinetic data for guaiacol is presented. |
| popPK | Qureshi_2025 | irrelevant | 0 | 0 | The study focuses on the antimicrobial and binding properties of eugenol and cinnamaldehyde, and does not report toxicokinetic parameters for guaiacol. |
| popPK | Ragi_2023 | irrelevant | 1 | 2 | The paper is an exposure study measuring concentrations of guaiacol sulfate (a metabolite) in CKD patients, not a toxicokinetic study of guaiacol itself with kinetic parameters. |
| PGx | Santos_2014 | not_relevant | 0 | 0 | The study focuses on plant drought tolerance in cacao genotypes and does not involve pharmacogenomics or the drug guaiacol. |
| popPK | Sapota_2003 | irrelevant | 0 | 0 | The study focuses on the toxicokinetics of o-anisidine, mentioning guaiacol only as a commercial derivative in the introduction. |
| PGx | Sedlárová_2007 | not_relevant | 0 | 0 | The paper studies plant pathology and guaiacol peroxidase enzyme activity in lettuce, not human pharmacogenomics of the drug guaiacol. |
| PGx | Seyed_2023 | not_relevant | 0 | 0 | The paper investigates the effect of biostimulants on salt stress in rose plants; the mention of 'guaiacol peroxidase' is a plant enzyme assay, not pharmacogenomics or human PK/PD. |
| PGx | Sharma_2024 | not_relevant | 0 | 0 | The paper reports plant physiological responses to waterlogging stress, not a pharmacogenomic effect on the pharmacokinetic/pharmacodynamic parameters of guaiacol as a drug. |
| PGx | Shelke_2019 | not_relevant | 0 | 0 | The paper investigates salt tolerance in soybean and mentions guaiacol peroxidase as an enzyme marker, not guaiacol as a drug subject to pharmacokinetic or pharmacodynamic changes. |
| PGx | Singh_2009 | not_relevant | 0 | 0 | The paper studies rice plants and arsenic toxicity, not human pharmacogenomics of guaiacol. |
| popPK | Singh_2026 | irrelevant | 0 | 0 | The paper focuses on the synthesis and in vitro antioxidant activity of phenothiazine derivatives and does not contain any toxicokinetic parameters for guaiacol. |
| PGx | Striganavičiūtė_2025 | not_relevant | 0 | 0 | The paper investigates plant-microbe interactions in silver birch, where guaiacol is used only as a substrate to measure peroxidase enzyme activity, not as a drug subject to human pharmacogenomic analysis. |
| PGx | Takács_2018 | not_relevant | 0 | 0 | The paper studies the effect of a plant gene mutation on the H2O2 metabolism of tomato plants in response to salicylic acid, not the pharmacogenomics of guaiacol in humans. |
| PGx | Talukdar_2013 | not_relevant | 0 | 0 | The paper studies arsenic toxicity and nitric oxide in plants, mentioning guaiacol only as a substrate for guaiacol peroxidase activity, not as a drug subject to pharmacogenomic analysis. |
| PGx | Tóth_2021 | not_relevant | 0 | 0 | The paper investigates plant physiology under aluminum stress, not the pharmacokinetics of guaiacol in humans. |
| popPK | Vauthey_2000 | irrelevant | 0 | 0 | The paper studies the physicochemical solubilization of guaiacol in synthetic polymer micelles, not its biological toxicokinetics in humans or animals. |
| PGx | Wang_2011 | not_relevant | 0 | 0 | The paper studies plant physiology and nitric oxide effects, not human pharmacogenomics or guaiacol pharmacokinetics/dynamics. |
| PGx | Yadu_2017 | not_relevant | 0 | 0 | The paper discusses plant physiology and salinity tolerance in peas, not human pharmacogenomics or the metabolism of guaiacol. |
| popPK | Zhao_2007 | irrelevant | 0 | 0 | The paper focuses on the metabolism and covalent binding of paroxetine, mentioning guaiacol only as a structural regioisomer of a metabolite, not as the subject of toxicokinetic study. |
| PGx | de_2005 | not_relevant | 0 | 0 | The paper studies plant physiology and salt stress in maize, not human pharmacogenomics or the drug guaiacol. |
| PGx | Štolfa_2021 | not_relevant | 0 | 0 | The study investigates plant physiology (antioxidative status in wheat varieties) in response to zinc treatment, not human pharmacogenomics or the pharmacokinetics/pharmacodynamics of guaiacol as a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bguaiacol%5D&amp;body=Drug%3A%20guaiacol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_guaiacol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 18:33 UTC</sub>
