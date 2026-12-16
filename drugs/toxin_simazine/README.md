<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Simazine&quot;}]"></div>

# Simazine

- **generic name:** Simazine
- **T3DB:** [T3D3922](http://www.t3db.ca/toxins/T3D3922) · **PubChem:** [CID 5216](https://pubchem.ncbi.nlm.nih.gov/compound/5216)

## About

Simazine is a herbicide of the triazine class. The compound is used to control broad-leaved weeds and annual grasses.

- **Category:** Pesticide, Household Toxin, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Carcinogenicity:** IARC group 3, not classifiable as to its carcinogenicity to humans.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3922">T3DB T3D3922</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 122-34-9 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:27496">ChEBI 27496</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| Simazine | parent | 201.658 | C7H12ClN5 | PubChem | [5216](https://pubchem.ncbi.nlm.nih.gov/compound/5216) | Brandhonneur_2020 |
| Diamino-s-chlorotriazine (DACT) | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q88 — no SI value to build from</sub> | [Brandhonneur_2020_reference](drugs/toxin_simazine/Simazine_Brandhonneur2020_reference.md) | held back | 1-compartment, IV | 4 | Brandhonneur N et al., Maternal and Fetal Blood Pharmacokineti…, Toxicological sciences : an… (2020) | [10.1093/toxsci/kfz223](https://doi.org/10.1093/toxsci/kfz223) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 00:15 | 6:25 | 1/0/0 | 0/0/0 | 0/0/0 | 263,960/19,902 | einfracz / qwen3.8-27b | 7 | 2/3 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 37 matched, 37 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Schuler_2005.pdf` | Schuler LJ et al., Joint toxicity of triazine herbicides a…, Archives of environmental c… (2005) | pd | 5 | [10.1007/s00244-004-0224-8](https://doi.org/10.1007/s00244-004-0224-8) | [15988628](https://www.ncbi.nlm.nih.gov/pubmed/15988628) | metadata signals extractable PD data (EC50) |
| `Yamagishi_2016.pdf` | Yamagishi T et al., Rapid ecotoxicological bioassay using d…, Ecotoxicology (London, Engl… (2016) | pd | 5 | [10.1007/s10646-016-1718-7](https://doi.org/10.1007/s10646-016-1718-7) | [27633095](https://www.ncbi.nlm.nih.gov/pubmed/27633095) | metadata signals extractable PD data (EC50) |
| `Hanioka_1998.pdf` | Hanioka N et al., Changes in rat liver cytochrome P450 en…, Xenobiotica; the fate of fo… (1998) | pgx | 7 | [10.1080/004982598239263](https://doi.org/10.1080/004982598239263) | [9711812](https://www.ncbi.nlm.nih.gov/pubmed/9711812) | metadata signals extractable PGX data (CYP2C11, PK/PD-context) |

<sub>queue written 2026-12-07 00:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abass_2021 | irrelevant | 0 | 0 | The paper is a narrative review discussing toxicokinetics generally and provides no original quantitative kinetic parameters (e.g., half-life, clearance, rate constants) for simazine. |
| PGx | Azab_2016 | not_relevant | 0 | 0 | The study investigates phytoremediation in transgenic plants, not the pharmacokinetics or pharmacodynamics of simazine in humans based on genetic variation. |
| popPK | Blank_2020 | irrelevant | 0 | 0 | The paper is an ecological biomonitoring study reporting pesticide concentrations in water and sediment, not toxicokinetic parameters for simazine. |
| popPK | Brandhonneur_2015 | irrelevant | 0 | 0 | The paper is a method validation study for pesticide analysis in tissues and contains no kinetic parameters, half-lives, or rate constants for simazine. |
| popPK | Elias_2018 | irrelevant | 0 | 0 | The paper is a meta-analysis of pesticide transport in agricultural runoff (environmental fate), not a toxicokinetic study, and reports no kinetic parameters for simazine in biological systems. |
| popPK | Erny_2013 | irrelevant | 0 | 0 | The paper describes an analytical method for solid phase extraction of simazine from water and does not report any toxicokinetic parameters. |
| PGx | Hanioka_1998 | not_relevant | 0 | 0 | The study examines the effect of simazine on rat liver CYP450 enzymes (enzyme kinetics/activity) and does not report pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Hoppin_2017 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting associations between pesticide use and wheeze, containing no toxicokinetic parameters such as half-life, clearance, or partition coefficients for simazine. |
| popPK | Irace-Guigand_2003 | irrelevant | 0 | 0 | The study measures sorption/partition coefficients of simazine onto organic colloids in river water, which are environmental fate parameters and not toxicokinetic parameters (half-life, clearance, tissue distribution, etc.) for the substance in a biological subject. |
| popPK | Karmaus_2025 | irrelevant | 0 | 0 | The paper is an in vitro high-throughput screening review focusing on carcinogenic mechanisms (e.g., CYP induction, PDE inhibition) and reports no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for simazine. |
| PGx | Kobbia_2001 | not_relevant | 0 | 0 | The paper describes the ecotoxicological effects of simazine on algae and mentions genetic differences in recovery time, but it does not report a pharmacogenomic effect on PK/PD parameters of simazine. |
| popPK | Louchart_2007 | irrelevant | 0 | 0 | The paper reports environmental partition coefficients (Kd) for herbicides in soil, which are environmental fate parameters, not toxicokinetic parameters for a biological organism. |
| popPK | Miranda_2008 | irrelevant | 0 | 0 | The paper reports bioaccumulation concentrations and histopathological effects of simazine and other pollutants in fish, but it does not report quantitative toxicokinetic parameters such as half-lives, clearance, or partition coefficients. |
| popPK | Schuler_2005 | irrelevant | 0 | 0 | The paper reports toxicity potentiation (EC50 changes) of organophosphates by simazine in midges, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for simazine. |
| popPK | Silva_2023 | irrelevant | 2 | 0 | The paper compares computational models to a USEPA PBPK model for simazine in rats, but it does not present its own primary kinetic parameter values for simazine (such as half-lives, clearance, or partition coefficients) in the provided evidence; it focuses on comparing predicted Points of Departure (PODs). |
| popPK | Tran_2007 | irrelevant | 0 | 0 | The paper reports uptake kinetics of simazine into a passive sampling device (SDB-XC Empore disk), which is a methodological measurement parameter for an environmental monitoring tool, not a biological or physiological toxicokinetic parameter (half-life, clearance, partition coefficient in organisms) for the substance. |
| popPK | Trimble_2006 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Velisek_2013 | irrelevant | 0 | 0 | The paper reports acute toxicity LC50 values (lethal concentrations) rather than toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | do_2018 | irrelevant | 0 | 0 | This is an ecological biomonitoring study of fish biomarkers in response to environmental exposure, reporting no quantitative toxicokinetic parameters (half-lives, rate constants, clearances) for simazine. |
| popPK | do_2024 | irrelevant | 0 | 0 | The paper reports binding constants of simazine to humic acids in a chemical system, not toxicokinetic parameters in humans or animals. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsimazine%5D&amp;body=Drug%3A%20simazine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_simazine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 00:13 UTC</sub>
