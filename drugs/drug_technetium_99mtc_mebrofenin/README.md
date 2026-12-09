<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V09D&quot;,&quot;href&quot;:&quot;atc/V09D.md&quot;},{&quot;label&quot;:&quot;technetium (99mTc) mebrofenin&quot;}]"></div>

# technetium (99mTc) mebrofenin

- **generic name:** technetium (99mTc) mebrofenin
- **ATC codes:** `V09DA04`
- **DrugBank:** [DB09137](https://go.drugbank.com/drugs/DB09137) · **PubChem:** none
- **groups:** approved, withdrawn

## About

Technetium (99mTc) mebrofenin is a diagnostic radiopharmaceutical employed for imaging the liver and gallbladder. It is administered intravenously as a reconstituted solution from a sterile powder kit. The product has been withdrawn from the market.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q7692227](https://www.wikidata.org/wiki/Q7692227), [Wikipedia](https://en.wikipedia.org/wiki/Technetium_(99mTc)_mebrofenin?oldid=1330193236) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| technetium_99mtc_mebrofenin | metabolite | 867.428 | C30H34Br2N4O10Tc | PubChem | [172866200](https://pubchem.ncbi.nlm.nih.gov/compound/172866200) | Ali_2017 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Ali_2017_reference](drugs/drug_technetium_99mtc_mebrofenin/Technetium99mtcMebrofenin_Ali2017_reference.md) | — | 1-compartment (no model) | 2 | Ali I et al., Transporter-Mediated Alterations in Pat…, Clinical pharmacology and t… (2017) | [10.1002/cpt.997](https://doi.org/10.1002/cpt.997) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Mizuguchi_2014_99m_Tc_mebrofenin_hepatobiliary_scintigraphy](drugs/drug_technetium_99mtc_mebrofenin/pd_Mizuguchi_2014_99m_Tc_mebrofenin_hepatobiliary_scintigraphy.md) | hepatobiliary scintigraphy ← technetium_99mtc_mebrofenin · model not identified | — | Mizuguchi T et al., Preoperative liver function assessments…, Surgery today (2014) | [10.1007/s00595-013-0534-4](https://doi.org/10.1007/s00595-013-0534-4) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=technetium_99mtc_mebrofenin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `SLCO1B1` substrate, `SLCO1B3` substrate | DrugBank actor |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 05:33 | 0:03 | 0/1/0 | 1/0/0 | 0/0/0 | 3,838/152 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 64 matched, 14 returned
- **screened:** 3  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ghibellini_2007 | irrelevant | 3 | 6 | The study focuses on in vitro-in vivo correlations for Tc-99m sestamibi, with mebrofenin serving only as a historical comparator whose biliary clearance value (16.1 mL/min/kg) is cited for validation rather than as the primary subject of a new PK study. |
| PGx | Ghibellini_2007 | not_relevant | 0 | 0 | The paper reports pharmacokinetic parameters (biliary clearance) but does not report any pharmacogenomic effects or gene variant associations. |
| popPK | Kapuściński_1986 | irrelevant | 3 | 0 | The study reports scintigraphic kinetic parameters (Tmax, T50%, MTT) but does not provide quantitative compartmental PK parameters (CL, V, ka) for technetium_99mtc_mebrofenin in the text or evidence provided. |
| PGx | Kapuściński_1986 | not_relevant | 0 | 0 | The study compares radiopharmaceutical kinetics in rabbits and contains no information regarding genetic variants or pharmacogenomics. |
| popPK | Kapuściński_1993 | relevant | 7 | 1 | The study reports quantitative hepatic plasma clearance parameters for 99mTc-mebrofenin, but the specific numeric values are not present in the provided evidence text. |
| PGx | Kapuściński_1993 | not_relevant | 0 | 0 | The paper investigates the effect of toxic liver damage (CCl4) on drug clearance, not the effect of a specific genetic variant on a PK/PD parameter. |
| popPK | Kapuściński_1993_2 | relevant | 6 | 0 | The study investigates the plasma clearance of 99mTc-mebrofenin in rabbits, which is a relevant disposition parameter, but the provided abstract contains no specific numeric values for clearance or other PK parameters. |
| PGx | Kapuściński_1993_2 | not_relevant | 0 | 0 | The study investigates the effect of experimental CCl4-induced liver damage on 99mTc-mebrofenin clearance, not the effect of a specific gene variant or genotype. |
| popPK | Kapuściński_1995 | irrelevant | 6 | 0 | The paper is a pharmacokinetic study in rabbits, but the provided evidence contains no quantitative PK parameter values (clearance, volume, etc.). |
| PGx | Kapuściński_1995 | not_relevant | 0 | 0 | The study investigates toxic liver damage (environmental factor) rather than a gene variant or genotype affecting PK/PD. |
| popPK | Kovács_2017 | irrelevant | 1 | 0 | Mebrofenin is used as a diagnostic imaging agent, and numeric values are only described in figures not provided. |
| popPK | Marie_2021 | relevant | 8 | 0 | The paper discusses pharmacokinetic modeling of the drug technetium_99mtc_mebrofenin, but the provided evidence contains only abstract/introductory text without any specific numeric parameter values. |
| PGx | Marie_2021 | not_relevant | 0 | 0 | The paper discusses the mechanism of hepatobiliary transport for 99mTc-mebrofenin but does not report any genetic variants or pharmacogenomic effects on its PK/PD parameters. |
| popPK | McGinty_1994 | irrelevant | 4 | 2 | The study measures technetium-99m mebrofenin in pigs to assess hepatic function during sepsis, reporting only relative changes (percentages and fold-changes) in uptake and elimination half-time, not absolute quantitative PK parameters (CL, V, Q) for the drug itself as the subject of a PK study. |
| PGx | McGinty_1994 | not_relevant | 0 | 0 | The paper studies the effects of sepsis/trauma on technetium-99m mebrofenin kinetics in pigs but does not report any pharmacogenomic effects based on gene variants or genotypes. |
| popPK | Mizuguchi_2014 | irrelevant | 0 | 0 | The paper is a review of liver function assessment methods that mentions Tc-99m mebrofenin only as a diagnostic imaging modality without reporting any pharmacokinetic parameter values. |
| PGx | Mizuguchi_2014 | not_relevant | 0 | 0 | The paper is a review of liver function assessment methods and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of technetium_99mtc_mebrofenin. |
| popPK | Morandi_2014 | irrelevant | 0 | 0 | The paper is a review of veterinary applications of liver scintigraphy and does not report original quantitative PK parameter values (e.g., specific CL, V, or t1/2 values) for technetium-99m mebrofenin. |
| PGx | Morandi_2014 | not_relevant | 0 | 0 | The paper reviews the clinical applications of liver scintigraphy in veterinary medicine and does not report any pharmacogenomic associations or effects on pharmacokinetic parameters. |
| PGx | Parker_2024 | not_relevant | 0 | 0 | The paper compares different calculation methods for mebrofenin clearance in a small cohort but does not investigate any gene variants, genotypes, or phenotypes (pharmacogenomics). |
| popPK | Rassam_2017 | irrelevant | 0 | 0 | This is a review article discussing liver function assessment modalities and does not report original quantitative pharmacokinetic parameters for technetium-99mtc_mebrofenin. |
| PGx | Rassam_2017 | not_relevant | 0 | 0 | The text is a review of liver function assessment modalities and does not report any pharmacogenomic effects or genotype-based variations in PK/PD parameters. |
| popPK | Ünal_2016 | irrelevant | 0 | 0 | The paper focuses on liver MRI using gadoxetic acid, mentioning Tc-99m mebrofenin only as a historical comparator without providing any pharmacokinetic data. |
| PGx | Ünal_2016 | not_relevant | 0 | 0 | The paper focuses on MRI liver function assessment and only mentions technetium-99m mebrofenin as an alternative diagnostic modality without reporting any pharmacogenomic effects. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btechnetium_99mtc_mebrofenin%5D&amp;body=Drug%3A%20technetium_99mtc_mebrofenin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_technetium_99mtc_mebrofenin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 05:31 UTC</sub>
