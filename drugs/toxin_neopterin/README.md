<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Neopterin&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Neopterin_Huang2025_reference&quot;,&quot;label&quot;:&quot;Huang_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_neopterin/Neopterin_Huang2025_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Neopterin_Mager2005_reference&quot;,&quot;label&quot;:&quot;Mager_2005_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_neopterin/Neopterin_Mager2005_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

# Neopterin

- **generic name:** Neopterin
- **T3DB:** [T3D4162](http://www.t3db.ca/toxins/T3D4162) · **DrugBank:** [DB02385](https://go.drugbank.com/drugs/DB02385) · **PubChem:** [CID 4455](https://pubchem.ncbi.nlm.nih.gov/compound/4455)
- **groups:** experimental

## About

Neopterin is a uremic toxin. Uremic toxins can be subdivided into three major groups based upon their chemical and physical characteristics: 1) small, water-soluble, non-protein-bound compounds, such as urea; 2) small, lipid-soluble and/or protein-bound compounds, such as the phenols and 3) larger so-called middle-molecules, such as beta2-microglobulin. Chronic exposure of uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease. …

- **Category:** Uremic Toxin, Food Toxin, Natural Toxin
- **Route of exposure:** endogenous, Ingestion, Dermal (contact)
- **Sources and uses:** Naturally produced by the body (endogenous).
- **Mechanism of toxicity:** Uremic toxins such as neopterin are actively transported into the kidneys via organic ion transporters (especially OAT3). Increased levels of uremic toxins can stimulate the production of reactive oxygen species. …
- **Health effects:** Chronic exposure to uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease.
- **Treatment:** Kidney dialysis is usually needed to relieve the symptoms of uremic syndrome until normal kidney function can be restored.
- **Detected in:** blood, cerebrospinal fluid, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4162">T3DB T3D4162</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 2009-64-5</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| neopterin | parent | 253.22 | C9H11N5O4 | PubChem | [4455](https://pubchem.ncbi.nlm.nih.gov/compound/4455) | Mager_2005 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="yes"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: paper_subject_is_other_drug</sub> | [Huang_2025_reference](drugs/toxin_neopterin/Neopterin_Huang2025_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Huang W et al., The safety, tolerability, pharmacokinet…, BMC pharmacology & toxicolo… (2025) | [10.1186/s40360-025-00937-9](https://doi.org/10.1186/s40360-025-00937-9) |
| <span class="pk-rf" hidden data-species="monkey" data-age="adult" data-status="Rejected" data-sim="yes"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (monkey), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">monkey</span><br><sub>blocking: paper_subject_is_other_drug</sub> | [Mager_2005_reference](drugs/toxin_neopterin/Neopterin_Mager2005_reference.md) | ▶ model + simulator | retention, 1 pool | 2 | Mager DE et al., Pharmacokinetics and pharmacodynamics o…, Pharmaceutical research (2005) | [10.1007/s11095-004-9009-z](https://doi.org/10.1007/s11095-004-9009-z) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ABCC2** | `Q307` · R1 | transport | [Cusato_2023](drugs/toxin_neopterin/pgx_Cusato_2023_ABCC2_Q307.md) | Cusato J et al., Antiretroviral Levels in the Cerebrospi…, Diagnostics (Basel, Switzer… (2023) | [10.3390/diagnostics13020295](https://doi.org/10.3390/diagnostics13020295) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **HNF4A** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | transport | [Cusato_2023](drugs/toxin_neopterin/pgx_Cusato_2023_HNF4A_Q100.md) | Cusato J et al., Antiretroviral Levels in the Cerebrospi…, Diagnostics (Basel, Switzer… (2023) | [10.3390/diagnostics13020295](https://doi.org/10.3390/diagnostics13020295) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **SLC22A6** | `Q21` · AUC ratio | transport | [Cusato_2023](drugs/toxin_neopterin/pgx_Cusato_2023_SLC22A6_Q21.md) | Cusato J et al., Antiretroviral Levels in the Cerebrospi…, Diagnostics (Basel, Switzer… (2023) | [10.3390/diagnostics13020295](https://doi.org/10.3390/diagnostics13020295) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **SLCO1A2** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | transport | [Cusato_2023](drugs/toxin_neopterin/pgx_Cusato_2023_SLCO1A2_Q100.md) | Cusato J et al., Antiretroviral Levels in the Cerebrospi…, Diagnostics (Basel, Switzer… (2023) | [10.3390/diagnostics13020295](https://doi.org/10.3390/diagnostics13020295) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=neopterin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCC2` transport, `SLCO1A2` transport | PGx paper |
| distribution | blood-brain barrier | `SLCO1A2` transport | PGx paper |
| excretion | kidney | `ABCC2` transport, `SLC22A6` transport | PGx paper |
| excretion | liver | `ABCC2` transport | PGx paper |

<sub>Actors without a tissue in the table: HNF4A (transport).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 14:02 | 20:17 | 0/2/0 | 0/0/0 | 0/0/4 | 354,946/25,856 | einfracz / qwen3.8-27b | 22 | 2/16 | 22/0 | 0 |

## Coverage

- **PubMed hits:** 139 matched, 115 returned
- **screened:** 4  ·  **relevant:** 4
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Werner_1987.pdf` | Werner ER et al., Determination of neopterin in serum and…, Clinical chemistry (1987) | popPK | 8 |  | [3802497](https://pubmed.ncbi.nlm.nih.gov/3802497) | Reports renal clearance of neopterin in humans with a specific numeric value (218 mL/min). |
| `Mager_2005.pdf` | Mager DE et al., Pharmacokinetics and pharmacodynamics o…, Pharmaceutical research (2005) | popPK | 7 | [10.1007/s11095-004-9009-z](https://doi.org/10.1007/s11095-004-9009-z) | [15771230](https://pubmed.ncbi.nlm.nih.gov/15771230) | The paper reports the elimination rate constant (0.0190 h^-1) for neopterin, which is a quantitative toxicokinetic parameter for the subject substance in the context of a PK/PD study. |
| `Huang_2022.pdf` | Huang YW et al., Novel long-acting ropeginterferon alfa-…, British journal of clinical… (2022) | pd | 5 | [10.1111/bcp.15176](https://doi.org/10.1111/bcp.15176) | [34907578](https://www.ncbi.nlm.nih.gov/pubmed/34907578) | metadata signals extractable PD data (PK/PD) |
| `Delille_2014.pdf` | Delille CA et al., Effect of protein binding on unbound at…, Journal of clinical pharmac… (2014) | pd | 4 | [10.1002/jcph.298](https://doi.org/10.1002/jcph.298) | [24691856](https://www.ncbi.nlm.nih.gov/pubmed/24691856) | metadata signals extractable PD data (IC50) |
| `Cusato_2024.pdf` | Cusato J et al., Host single nucleotide polymorphisms an…, International journal of an… (2024) | pgx | 5 | [10.1016/j.ijantimicag.2024.107137](https://doi.org/10.1016/j.ijantimicag.2024.107137) | [38508536](https://www.ncbi.nlm.nih.gov/pubmed/38508536) | metadata signals extractable PGX data (ABCB1) |

<sub>queue written 2026-12-08 13:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Airaghi_2000 | irrelevant | 0 | 0 | The paper focuses on alpha-MSH in haemodialysis patients and measures neopterin only as a concurrent biomarker without reporting any toxicokinetic parameters (half-life, clearance, etc.) for neopterin. |
| popPK | Atkins_1997 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for interleukin-12, and while it notes that serum neopterin levels rose, it does not provide any quantitative kinetic parameters (such as half-life, clearance, or rate constants) for neopterin itself. |
| popPK | Aulitzky_1988 | relevant | 4 | 1 | The paper discusses the renal clearance of neopterin and its correlation with creatinine, which is a kinetic parameter, but no specific quantitative values (e.g., clearance rate constants, half-lives, or volumes of distribution) are provided in the extracted evidence. |
| popPK | Aulitzky_1991 | irrelevant | 1 | 0 | Neopterin is measured as a secondary biomarker of immune activation in response to TNF-alpha, but the paper does not report quantitative toxicokinetic parameters (half-life, clearance, etc.) for neopterin itself. |
| PGx | Bahrehmand_2013 | not_relevant | 0 | 0 | The paper investigates the effect of PON1 polymorphism on SLE risk and general biomarkers (neopterin as an SLE marker) but does not report a pharmacokinetic or pharmacodynamic parameter of neopterin (which is an endogenous marker, not a drug). |
| PGx | Bahrehmand_2014 | not_relevant | 0 | 0 | The paper investigates the association of gene variants with neopterin as a biomarker of disease severity in SLE, not as a drug's pharmacokinetic or pharmacodynamic parameter. |
| popPK | Bakr_2006 | irrelevant | 0 | 0 | The paper reports steady-state or cross-sectional serum concentrations of neopterin in a disease context, not pharmacokinetic or toxicokinetic parameters such as half-life, clearance, or volume of distribution. |
| popPK | Ballow_2013 | irrelevant | 0 | 0 | The paper studies Staphylococcal protein A, using neopterin only as a biomarker of immune activation rather than as the subject of toxicokinetic characterization. |
| popPK | Bariş_2009 | irrelevant | 0 | 0 | The paper measures neopterin concentrations as a biomarker in an epidemiological study of diabetes patients but reports no quantitative toxicokinetic parameters such as half-life, clearance, or rate constants. |
| popPK | Basile_2012 | irrelevant | 1 | 0 | The paper reports pharmacokinetic parameters (half-life, AUC) for the administered substance HemaMax (IL-12), not for neopterin, which is mentioned only as a biomarker whose levels were increased. |
| popPK | Bernton_2014 | irrelevant | 0 | 0 | Neopterin is listed only as a biomarker in a toxicokinetic study of staphylococcal protein A, with no kinetic parameters provided for neopterin itself. |
| PGx | Blau_2003 | not_relevant | 0 | 0 | The paper reports on pathological biomarker levels (neopterin) in a genetic syndrome, not a pharmacogenomic effect on the PK/PD of a drug. |
| popPK | Buchwalder_2000 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of interferon-beta1a, and neopterin is measured only as a pharmacodynamic biomarker (biomarker of IFN activity) rather than being the subject of toxicokinetic characterization. |
| popPK | Byrnes-Blake_2012 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for pegylated interferon lambda-1, and neopterin is only mentioned as a biomarker that was unaffected by the drug, not as the subject substance with measured kinetic parameters. |
| PGx | Carducci_2020 | not_relevant | 0 | 0 | The paper investigates the genetic etiology of an inborn error of metabolism (PKU) and uses pterin levels for diagnosis, but it does not report the effect of gene variants on the pharmacokinetics or pharmacodynamics of neopterin as a therapeutic drug. |
| popPK | Carreño_1993 | irrelevant | 0 | 0 | The paper reports serum levels of neopterin as a biomarker of immune response in patients, providing no toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Carreño_2000 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Interleukin-12, and neopterin is mentioned only as a measured biomarker, not as the subject substance with reported kinetic parameters. |
| popPK | Cox_2013 | irrelevant | 0 | 0 | The paper reports urinary neopterin concentrations as a biomarker of macrophage activation in a clinical trial but does not report any toxicokinetic parameters (e.g., clearance, half-life, volume of distribution) for neopterin. |
| popPK | Cusato_2023 | irrelevant | 0 | 0 | Neopterin is used solely as a biomarker for CNS inflammation to correlate with antiretroviral drug concentrations, not as the subject of toxicokinetic analysis. |
| PGx | Cusato_2023 | not_relevant | 5 | 7 | The study reports the effect of host gene variants on the PK parameters (CSF/plasma ratios) of antiretroviral drugs, not on the pharmacokinetics or pharmacodynamics of neopterin. |
| PGx | Cusato_2024 | not_relevant | 0 | 0 | The study investigates genetic predictors of biomarkers in HIV patients and does not report the pharmacokinetics or pharmacodynamics of neopterin as a drug. |
| popPK | Căluțu_2022 | irrelevant | 0 | 0 | The paper is a review of diagnostic biomarkers for silicosis and mentions neopterin only as an indicator of cellular immunity, without reporting any quantitative toxicokinetic parameters (half-life, clearance, etc.) for neopterin. |
| popPK | De_2008 | irrelevant | 0 | 0 | Neopterin is measured as a biomarker of interferon activity, not as the subject substance for which toxicokinetic parameters are reported. |
| popPK | Dhondt_1988 | irrelevant | 0 | 0 | The paper describes a case of phenylalanine metabolism disorder where neopterin is used as a diagnostic biomarker (ratio to biopterin), but does not report kinetic parameters for neopterin itself. |
| PGx | Dhondt_1988 | not_relevant | 0 | 0 | The paper discusses a metabolic disorder (biopterin synthetase deficiency) and the diagnostic markers (neopterin/bioperin ratio), but does not report on the pharmacokinetics or pharmacodynamics of neopterin as a drug nor any pharmacogenomic effects. |
| popPK | Di_2008 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for interferon beta 1a, using neopterin only as a pharmacodynamic biomarker, not as the subject of toxicokinetic analysis. |
| PGx | Doddaballapur_2025 | not_relevant | 0 | 0 | The paper investigates metabolic changes in Parkinson's disease but does not report a pharmacogenomic effect (gene variant altering PK/PD) on neopterin; neopterin is treated as a biomarker of disease state, not a drug. |
| popPK | Dyner_1993 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of dehydroepiandrosterone (DHEA), and neopterin is mentioned only as an immune marker that decreased, with no kinetic parameters reported for neopterin itself. |
| PGx | García-Lestón_2012 | not_relevant | 0 | 0 | The paper reports that genetic polymorphisms had no significant influence on neopterin levels, which is a biomarker rather than a drug, and the study focuses on occupational lead exposure. |
| popPK | García-Vega_2012 | irrelevant | 2 | 5 | The paper reports kinetic parameters (half-life, AUC) for neopterin as a pharmacodynamic biomarker of interferon action, not as the subject toxicokinetic substance undergoing disposition, and neopterin is not the administered agent. |
| popPK | Glue_2000 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug pegylated interferon-alpha2b, while neopterin is mentioned only as a pharmacodynamic biomarker that increased in response to the treatment. |
| popPK | Godai_1991 | irrelevant | 0 | 0 | The paper is a clinical observational study reporting cross-sectional concentrations and excretion ratios in patients with chronic renal disease, containing no quantitative kinetic parameters such as half-life, clearance, or rate constants. |
| popPK | Hoeggerl_2023 | irrelevant | 0 | 0 | The paper measures neopterin concentrations as a clinical biomarker for immune response in an epidemiological study of post-COVID-19 syndrome, but reports no toxicokinetic parameters such as half-life, clearance, or rate constants. |
| popPK | Horvath_2008 | irrelevant | 0 | 0 | The paper describes a clinical case of GTP cyclohydrolase I deficiency and reports static CSF levels of neopterin, but provides no kinetic parameters (half-life, clearance, rate constants) for neopterin. |
| popPK | Hou_2004 | irrelevant | 0 | 0 | The paper measures neopterin levels as an inflammatory marker in an exposure/outcome study of chronic renal failure without reporting any kinetic parameters (clearance, half-life, etc.) for neopterin. |
| popPK | Hu_2015 | irrelevant | 1 | 2 | The paper models the pharmacokinetics of peginterferon beta-1a, using neopterin only as a pharmacodynamic biomarker (response) rather than the subject substance with intrinsic toxicokinetic parameters. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | no_text gate: only 116 chars of text extracted (&lt; 400) |
| popPK | Huber_1989 | irrelevant | 0 | 0 | The paper uses neopterin as a response marker for cytokine activity rather than providing quantitative pharmacokinetic parameters for neopterin itself. |
| PGx | Katayama_2001 | not_relevant | 0 | 0 | The paper reports immunological markers (including neopterin levels) in response to interferon treatment but contains no genetic variants or pharmacogenomic analysis. |
| popPK | Keilholz_1995 | irrelevant | 0 | 0 | The paper reports on the induction of neopterin as a marker of immunological response but provides no quantitative toxicokinetic parameters (half-life, clearance, etc.) for neopterin itself. |
| popPK | Khakoo_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ribavirin and interferon, while neopterin is mentioned only as a pharmacodynamic biomarker with no quantitative kinetic parameters reported. |
| PGx | Korner_2016 | not_relevant | 0 | 0 | The paper investigates a metabolic gene (PTPS) affecting neopterin as a metabolic biomarker and obesity phenotype, not the pharmacokinetics or pharmacodynamics of neopterin as a drug. |
| popPK | Lahoz_2009 | irrelevant | 0 | 0 | Neopterin is only mentioned as a biomarker of biological activity for interferon beta 1a, and no kinetic parameters for neopterin itself are reported. |
| popPK | Landmann_1993 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for muramyl tripeptide-phosphatidyl ethanolamine (MTP-PE), while neopterin is only mentioned as a biomarker of immunomodulation without any kinetic parameters (half-life, clearance, etc.) being reported for it. |
| popPK | Liang_2003 | irrelevant | 0 | 0 | The paper is an epidemiological/clinical study reporting cross-sectional correlations between inflammatory markers (including neopterin) and disease status, with no kinetic parameters such as half-life, clearance, or rate constants. |
| popPK | Mangge_2010 | irrelevant | 0 | 0 | The paper is a review of neopterin's role in cardiovascular disease and inflammation, containing no quantitative toxicokinetic parameters. |
| popPK | Miyachi_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ropeginterferon alfa-2b, with neopterin mentioned only as a pharmacodynamic biomarker, not as the subject substance for kinetic analysis. |
| popPK | Mulder_2008 | irrelevant | 0 | 0 | The paper reports an association between serum neopterin levels and skin autofluorescence in coronary artery disease patients, containing no toxicokinetic parameters (e.g., half-life, clearance) for neopterin. |
| popPK | Munafo_1998 | irrelevant | 0 | 0 | The paper measures neopterin as a pharmacodynamic biomarker for interferon beta-1a, not as the subject of toxicokinetic analysis; no kinetic parameters (e.g., half-life, clearance) for neopterin are reported. |
| PGx | Oxenkrug_2011 | not_relevant | 3 | 0 | The paper discusses neopterin as a biomarker for inflammation induced by an IFNG polymorphism, not as a drug subject to pharmacokinetic or pharmacodynamic modification by a gene variant. |
| PGx | Oxenkrug_2012 | not_relevant | 0 | 0 | The study investigates neopterin as a biomarker for response to antiviral therapy, not as a drug subject to pharmacokinetic or pharmacodynamic analysis influenced by genetic variants. |
| popPK | Sato_2018 | irrelevant | 0 | 0 | The paper reports the pharmacokinetics of the drug mogamulizumab, not neopterin, which is mentioned only as an inflammatory marker whose levels decreased in the cerebrospinal fluid. |
| popPK | Scheffer_2019 | irrelevant | 0 | 0 | The study measures urinary neopterin levels as a biomarker of immune activation/inflammation but does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for neopterin itself. |
| popPK | Schroecksnadel_2010 | irrelevant | 0 | 0 | The paper is an epidemiological study measuring neopterin concentrations to assess cardiovascular risk, providing no kinetic parameters (half-life, clearance, etc.). |
| popPK | Sebeková_2003 | irrelevant | 0 | 0 | The paper reports clinical outcomes and biomarker changes (including a non-specific rise in neopterin levels) but contains no quantitative toxicokinetic parameters such as half-life, clearance, or volume of distribution for neopterin. |
| popPK | Senaldi_1995 | irrelevant | 0 | 0 | The paper focuses on mannose binding protein (MBP) kinetics/levels in HIV patients, mentioning neopterin only as a comparator variable without reporting any kinetic parameters for neopterin itself. |
| popPK | Stretcher_1994 | irrelevant | 0 | 0 | The study focuses on zidovudine pharmacokinetics, with neopterin appearing only as a clinical biomarker for disease progression rather than the subject of kinetic analysis. |
| PGx | Tanhapour_2018 | not_relevant | 0 | 0 | The paper reports associations between gene variants and SLE risk or biomarker levels (including neopterin), but does not assess the pharmacokinetic or pharmacodynamic parameters of neopterin as a drug. |
| popPK | Thomas_2019 | relevant | 4 | 1 | The paper mentions a relative clearance value (1.8 times creatinine clearance) but lacks specific absolute kinetic parameters, and the specific numeric values are not directly extractable as standalone neopterin parameters. |
| popPK | Tilg_1993 | irrelevant | 0 | 0 | The paper reports cytokine concentrations (including neopterin) in response to IL-2 treatment but does not provide quantitative toxicokinetic parameters (half-life, clearance, volume) for neopterin itself. |
| popPK | Ulvik_2014 | irrelevant | 0 | 0 | The paper focuses on vitamin B-6 catabolism, and neopterin is used solely as an inflammatory biomarker/covariate rather than as the subject of toxicokinetic analysis. |
| PGx | Verbeek_2008 | not_relevant | 2 | 8 | The study reports a genetic deficiency affecting neurotransmitter metabolism and neopterin levels, not a pharmacogenomic effect on the PK/PD of a drug. |
| popPK | Viermyr_2025 | irrelevant | 0 | 0 | The paper measures neopterin as an inflammatory biomarker associated with adverse events in a clinical trial, but does not report any toxicokinetic parameters (half-life, clearance, etc.) for neopterin. |
| PGx | Vogt_2020 | not_relevant | 0 | 0 | The study examines pattern recognition receptors (MBL, ficolins) in interstitial lung disease; neopterin is only mentioned as a correlation marker for sarcoidosis activity, not as a drug with pharmacokinetic/pharmacodynamic parameters affected by genotypes. |
| popPK | Wikoff_2009 | irrelevant | 0 | 0 | The paper is an untargeted metabolomics study describing qualitative changes in the plasma metabolome following LCMV infection, explicitly noting that the neopterin pathway was not activated, and it reports no quantitative toxicokinetic parameters for neopterin. |
| popPK | Wolf_1987 | irrelevant | 1 | 0 | The paper discusses neopterin clearance and concentrations for clinical diagnosis but does not report specific quantitative kinetic parameters like half-life or rate constants in the provided text. |
| popPK | Yokoyama_2002 | irrelevant | 0 | 1 | The study reports steady-state plasma concentrations of neopterin in renal failure patients but provides no kinetic parameters such as half-life, clearance, or rate constants. |
| PGx | Zhang_2007 | not_relevant | 0 | 10 | The paper investigates the effects of GCH1 genetic variants on physiological parameters (NO, neopterin, BP) and not on the pharmacokinetic or pharmacodynamic parameters of a specific drug. |
| popPK | Zhang_2008 | irrelevant | 0 | 0 | Neopterin is used only as a biomarker for IFN-alpha activity in rhesus monkeys, not as the subject of any toxicokinetic parameter determination. |
| popPK | Zhao_2022 | irrelevant | 1 | 0 | The paper reports PK parameters for peginterferon beta-1a, and uses neopterin only as a pharmacodynamic marker (effect) rather than the subject substance for toxicokinetic analysis. |
| PGx | Zheng_2015 | not_relevant | 0 | 0 | The study compares pharmacokinetics of two interferon formulations and mentions neopterin as a biomarker, but it does not investigate the effect of gene variants or genotypes on PK/PD parameters. |
| PGx | Zoller_2015 | not_relevant | 0 | 0 | Neopterin is a biomarker of immune activation in this study, not a drug subject to pharmacokinetic or pharmacodynamic analysis. |
| popPK | Zurflüh_2005 | irrelevant | 0 | 0 | The paper describes a diagnostic method for measuring pterins in dried blood spots but does not report quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for neopterin. |
| PGx | Zurflüh_2005 | not_relevant | 0 | 0 | The paper discusses the diagnosis of BH4 deficiencies via pterin levels but does not report a pharmacogenomic effect (gene variant changing PK/PD) for neopterin as a drug. |
| popPK | Zwingenberger_1990 | irrelevant | 0 | 0 | The paper uses neopterin as a disease activity marker to assess treatment response in schistosomiasis and does not report any toxicokinetic parameters (half-life, clearance, etc.) for neopterin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bneopterin%5D&amp;body=Drug%3A%20neopterin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_neopterin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 13:57 UTC</sub>
