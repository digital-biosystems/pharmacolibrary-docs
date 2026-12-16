<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Heptachlor epoxide&quot;}]"></div>

# Heptachlor epoxide

- **generic name:** Heptachlor epoxide
- **T3DB:** [T3D0046](http://www.t3db.ca/toxins/T3D0046) · **PubChem:** [CID 13930](https://pubchem.ncbi.nlm.nih.gov/compound/13930)

## About

Heptachlor epoxide is a chemical produced when heptachlor is broken down by bacteria and animals. Heptachlor is a manufactured cyclodiene organochlorine insecticide. As it is a persistant organic pollutant, heptachlor use is banned or limited in most areas. …

- **Category:** Pesticide, Pollutant, Synthetic Toxin
- **Route of exposure:** oral, inhalation, dermal
- **Sources and uses:** Heptachlor epoxide is a chemical produced when heptachlor is broken down by bacteria and animals. Heptachlor was originally widely produced as an insecticide, but is now used only in fire and control in underground transformers.
- **Mechanism of toxicity:** Heptachlor epoxide is a central nervous system stimulant. It non-competitively blocks neurotransmitter action at gamma-amino butyric acid receptors, resulting in overstimulation of the nervous system. …
- **Health effects:** Exposure to heptachlor epoxide may cause damage to liver, nervous system, and immune system.
- **Carcinogenicity:** No indication of carcinogenicity (not listed by IARC).
- **Treatment:** Treatment is symptomatic and is aimed at controlling convulsions, coma, and respiratory depression.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0046">T3DB T3D0046</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 1024-57-3 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:25520">ChEBI 25520</a></small></p>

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
| 2026-12-06 16:34 | 5:50 | 0/0/0 | 0/0/0 | 0/0/0 | 116,453/5,797 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 44 matched, 44 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Schimmel_1976.pdf` | Schimmel SC et al., Heptachlor: toxicity to and uptake by s…, Journal of toxicology and e… (1976) | popPK | 10 | [10.1080/15287397609529397](https://doi.org/10.1080/15287397609529397) | [966323](https://pubmed.ncbi.nlm.nih.gov/966323) | The paper reports bioaccumulation factors (tissue:water concentration ratios), which are quantitative kinetic/physicochemical parameters for heptachlor epoxide in fish and shrimp. |

<sub>queue written 2026-12-06 16:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adeshina_1991 | irrelevant | 0 | 0 | The paper describes a risk assessment methodology using metabolite data and default assumptions, but does not report specific quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for heptachlor epoxide in the provided evidence. |
| popPK | Albrecht_1987 | irrelevant | 0 | 0 | The paper reports on CNS toxicity and kindling effects (pharmacodynamic outcomes) rather than quantitative toxicokinetic parameters like half-life, clearance, or partition coefficients. |
| popPK | Araujo-León_2019 | irrelevant | 0 | 0 | The paper is an exposure biomonitoring study reporting only static concentrations of heptachlor epoxide in opossum serum, without any kinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Aver_2020 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Baker_1991 | irrelevant | 0 | 0 | The paper describes a study design for assessing body concentrations but does not report any quantitative toxicokinetic parameters such as half-life, clearance, or rate constants. |
| popPK | Bassig_2019 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting associations between serum concentrations and AML risk, containing no quantitative toxicokinetic parameters (e.g., half-lives, clearance, partition coefficients). |
| popPK | Becker_1997 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Cassidy_1994 | irrelevant | 2 | 0 | The paper studies behavioral and hormonal outcomes of chlordane exposure, reporting plasma levels only qualitatively (as "representative") without providing specific numeric kinetic parameters for heptachlor_epoxide. |
| popPK | Chikuni_1991 | irrelevant | 0 | 0 | The paper reports steady-state residue concentrations in human milk (exposure/monitoring data) rather than kinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Desforges_2024 | irrelevant | 0 | 0 | The paper reports environmental concentrations in killer whales and human health risk thresholds (TDI) but does not provide any quantitative toxicokinetic parameters (half-life, clearance, etc.) for heptachlor epoxide. |
| popPK | Dogheim_1991 | irrelevant | 0 | 0 | The paper reports static residue levels in human milk and dietary intakes, not toxicokinetic parameters like half-life or clearance. |
| popPK | Doong_1999 | irrelevant | 0 | 0 | The paper reports environmental concentrations and estimated daily dietary intakes in food, but contains no toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for heptachlor epoxide. |
| popPK | Downey_1975 | irrelevant | 0 | 0 | The paper reports static residue concentrations in milk and dairy products, not toxicokinetic parameters like half-life or clearance. |
| popPK | Gladen_2003 | irrelevant | 0 | 0 | The paper is an epidemiological study measuring concentrations of heptachlor epoxide in maternal milk to assess birth weight outcomes, containing no toxicokinetic parameters (half-life, clearance, etc.). |
| popPK | Hassan_2021 | irrelevant | 0 | 0 | The paper reports only tissue concentrations and geographical patterns of heptachlor epoxide in reindeer, with no quantitative toxicokinetic parameters (e.g., half-life, clearance) reported. |
| popPK | Khanjani_2006 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting associations between pesticide contamination and breast cancer risk, containing no quantitative toxicokinetic parameters (e.g., half-lives, clearance rates) for heptachlor epoxide. |
| popPK | Klemmer_1977 | irrelevant | 1 | 1 | The paper reports static tissue concentrations (autopsy data) rather than dynamic kinetic parameters (rate constants, half-lives, or clearance) for heptachlor epoxide. |
| popPK | Kucklick_2002 | irrelevant | 0 | 0 | The paper reports static tissue concentrations of persistent organochlorines, including heptachlor epoxide, in wildlife but contains no kinetic parameters such as half-lives, rate constants, or clearance values. |
| popPK | Lee_2014 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting associations between POP concentrations and metabolic syndrome risk, with no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for heptachlor_epoxide. |
| popPK | Leoni_1989 | irrelevant | 0 | 0 | The paper is an exposure assessment of daily dietary intake and body concentrations in humans, containing no quantitative toxicokinetic parameters (half-life, rate constants, etc.) for heptachlor_epoxide. |
| popPK | Liu_2007 | irrelevant | 0 | 0 | The paper describes a chemical absorption method for removing pollutants from water and does not report any biological or toxicokinetic parameters for heptachlor epoxide. |
| popPK | Luderer_2013 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting associations between exposure and reproductive outcomes (hormones, puberty age), but it does not report quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for heptachlor epoxide. |
| popPK | Miranda_2009 | irrelevant | 0 | 0 | The paper reports static tissue concentrations and a general correlation with logKow, but provides no quantitative kinetic parameters (e.g., rate constants, half-lives, or partition coefficients) for heptachlor epoxide. |
| popPK | Nguyen_2026 | irrelevant | 0 | 0 | The paper is a risk assessment and occurrence study reporting residue levels and hazard quotients, containing no kinetic parameters (half-life, clearance, etc.) for heptachlor epoxide. |
| popPK | Odabasi_2012 | irrelevant | 0 | 0 | The paper measures octanol-air partition coefficients and environmental fluxes, which are environmental fate parameters, not biological toxicokinetic parameters (half-life, clearance, PBPK) for the substance. |
| popPK | Otchere_2005 | irrelevant | 0 | 0 | The paper reports environmental residue concentrations in bivalves but does not contain any quantitative toxicokinetic parameters (half-lives, rate constants, partition coefficients, etc.) for heptachlor epoxide. |
| popPK | Pelić_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Pines_1986 | irrelevant | 0 | 0 | The study is an observational assessment of organochlorine levels in patient serum and does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Polanco_2017 | irrelevant | 0 | 0 | The paper reports static concentrations of OCP residues in breast milk and water, which is an exposure/monitoring study without any toxicokinetic parameters (such as half-life, clearance, or partition coefficients). |
| popPK | Prado_2009 | irrelevant | 0 | 0 | The paper reports genotoxicity outcomes (DNA damage/micronuclei) rather than toxicokinetic parameters for heptachlor epoxide. |
| popPK | Quinsey_1995 | irrelevant | 0 | 0 | The paper reports environmental exposure levels and contamination prevalence in breast milk but provides no quantitative toxicokinetic parameters (half-life, clearance, etc.) for heptachlor epoxide. |
| popPK | Ramos_2017 | irrelevant | 0 | 0 | The paper reports population biomonitoring exposure data (serum concentrations) for heptachlor-epoxide but provides no kinetic parameters (half-life, rate constants, etc.). |
| popPK | Ren_2027 | irrelevant | 0 | 0 | The study is an epidemiological investigation of associations between POP blood levels and adiposity, reporting no quantitative toxicokinetic parameters for heptachlor_epoxide. |
| popPK | Schmitt_2002 | irrelevant | 0 | 0 | The paper is an environmental monitoring study reporting concentrations of organochlorines in fish tissues, not toxicokinetic parameters or disposition kinetics. |
| popPK | Shen_2007 | irrelevant | 0 | 0 | The paper reports only static exposure concentrations in breast milk and placenta, without any toxicokinetic parameters such as half-life or rate constants for heptachlor epoxide. |
| popPK | Sim_1998 | irrelevant | 0 | 0 | The paper is an epidemiological study measuring static body burdens (breast milk concentrations) and exposure sources, reporting no kinetic parameters such as half-lives, rate constants, or clearance. |
| popPK | Wu_2014 | irrelevant | 0 | 0 | The paper is an environmental monitoring and health risk assessment study reporting environmental concentrations and cancer risk, containing no toxicokinetic parameters. |
| popPK | Zhang_2014 | irrelevant | 0 | 0 | The paper is an exposure and bioaccumulation study reporting environmental concentrations and bioaccumulation factors, containing no toxicokinetic parameters such as half-life, rate constants, or PBPK model parameters for heptachlor epoxide. |
| popPK | Zhao_2013 | irrelevant | 0 | 0 | The paper reports static residual concentrations and tissue distribution in fish, but contains no quantitative kinetic parameters (e.g., half-life, rate constants) for heptachlor epoxide. |
| PGx | Zhao_2025 | not_relevant | 0 | 0 | The paper is a theoretical computational study of enzyme isoform specificity and does not report genetic variants or their effects on pharmacokinetic parameters. |
| popPK | Zietz_2008 | irrelevant | 0 | 0 | The paper reports steady-state concentrations in human milk from a biomonitoring study and contains no kinetic parameters such as half-life or rate constants for heptachlor epoxide. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bheptachlor_epoxide%5D&amp;body=Drug%3A%20heptachlor_epoxide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_heptachlor_epoxide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
