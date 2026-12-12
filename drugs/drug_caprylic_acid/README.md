<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Caprylic acid&quot;}]"></div>

# Caprylic acid

- **generic name:** Caprylic acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04519](https://go.drugbank.com/drugs/DB04519) · **PubChem:** [CID 379](https://pubchem.ncbi.nlm.nih.gov/compound/379)
- **molar mass:** 144.2114 g/mol (C8H16O2) — DrugBank
- **groups:** approved, investigational, withdrawn

## About

**Description.** Caprylic acid is an eight-carbon chain fatty acid, also known systematically as octanoic acid. It is found naturally in coconuts and breast milk. It is an oily liquid with a slightly unpleasant rancid-like smell that is minimally soluble in water.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB04519">DrugBank DB04519</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| octanoic acid | parent | 144.211 | C8H16O2 | DrugBank | [379](https://pubchem.ncbi.nlm.nih.gov/compound/379) | Voller_2016 |
| 1-octanol | metabolite | 130.231 | C8H18O | PubChem | [957](https://pubchem.ncbi.nlm.nih.gov/compound/957) | Voller_2016 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Voller_2016_reference](drugs/drug_caprylic_acid/CaprylicAcid_Voller2016_reference.md) | held back | 1-compartment, oral | 7 | Voller B et al., Dose-escalation study of octanoic acid…, The Journal of clinical inv… (2016) | [10.1172/JCI83621](https://doi.org/10.1172/JCI83621) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from keyword rules on the title and abstract — no LLM answer yet).">in vitro</span> | [Marounek_2003_utilization_of_glucose](drugs/drug_caprylic_acid/pd_Marounek_2003_utilization_of_glucose.md) | utilization of glucose biomarker turnover ← caprylic acid | — | Marounek M et al., Susceptibility of Escherichia coli to C…, Folia microbiologica (2003) | [10.1007/BF02931506](https://doi.org/10.1007/BF02931506) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=caprylic_acid).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | `SLC22A6` inhibitor, `SLC22A8` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: PPARA (unknown), SLC22A11 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 01:42 | 13:15 | 1/0/0 | 1/0/0 | 0/0/0 | 339,254/49,563 | einfracz / qwen3.8-27b | 11 | 2/4 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 141 matched, 105 returned
- **screened:** 5  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Liu_1993.pdf` | Liu MJ et al., Pharmacokinetics and pharmacodynamics o…, Biopharmaceutics & drug dis… (1993) | popPK | 5 | [10.1002/bdd.2510140406](https://doi.org/10.1002/bdd.2510140406) | [8499583](https://pubmed.ncbi.nlm.nih.gov/8499583) | The study investigates octanoic acid (synonymous with caprylic acid) in rats, which is a relevant PK study, but the provided evidence contains only qualitative descriptions and no numeric parameter values. |
| `Wang_2025.pdf` | Wang K et al., The effect of PM2.5 exposure on placent…, Ecotoxicology and environme… (2025) | pd | 5 | [10.1016/j.ecoenv.2025.117891](https://doi.org/10.1016/j.ecoenv.2025.117891) | [39978100](https://www.ncbi.nlm.nih.gov/pubmed/39978100) | metadata signals extractable PD data (exposure-response) |
| `Aanaimuthu_2025.pdf` | Aanaimuthu R et al., Neurodegenerative protection with Orgah…, International journal of cl… (2025) | pd | 4 | [10.5414/CP204742](https://doi.org/10.5414/CP204742) | [40643181](https://www.ncbi.nlm.nih.gov/pubmed/40643181) | metadata signals extractable PD data (IC50) |
| `Liu_2021.pdf` | Liu Y et al., Establishment of an immunological detec…, Food additives & contaminan… (2021) | pd | 4 | [10.1080/19440049.2021.1876251](https://doi.org/10.1080/19440049.2021.1876251) | [33667148](https://www.ncbi.nlm.nih.gov/pubmed/33667148) | metadata signals extractable PD data (IC50) |
| `Zhao_2003.pdf` | Zhao SQ et al., Studies on purification of methamidopho…, Biomedical and environmenta… (2003) | pd | 4 |  | [12964784](https://www.ncbi.nlm.nih.gov/pubmed/12964784) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 01:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alcantara_2019 | irrelevant | 0 | 0 | The subject drug is mupirocin, and caprylic acid is merely a lipid component of the nanostructured lipid carrier formulation, not the drug being analyzed for pharmacokinetics. |
| popPK | Amer_2025 | irrelevant | 0 | 0 | The paper is a review of peptide delivery technologies and does not report pharmacokinetic parameters for caprylic acid. |
| popPK | Azulay_2010 | relevant | 4 | 2 | The study uses caprylic acid (octanoic acid) as a tracer for gastric emptying and fits a mathematical model to the data, but does not report standard PK parameters (CL, V) or numeric values in the provided text. |
| popPK | Baghdadi_2020 | irrelevant | 0 | 0 | The study investigates the effect of sodium octanoate (caprylic acid) on platelet viability and ingestion rates in vitro, not the pharmacokinetic disposition parameters (CL, V, etc.) of caprylic acid itself. |
| popPK | Bailey_2014 | irrelevant | 0 | 0 | The study focuses on ciliary beat frequency and PKCε activity in aging mice and does not report pharmacokinetic parameters for caprylic acid. |
| popPK | Bandeira_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of salmon calcitonin, not caprylic acid (which is mentioned only as a carrier molecule name, not the subject of PK analysis). |
| popPK | Brodsky_2012 | irrelevant | 0 | 0 | The study describes caprylic acid as a chemical agent for protein purification (precipitation), not as a drug subject to pharmacokinetic analysis. |
| popPK | Burdette_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and metabolism of Lipid 5, a component of lipid nanoparticles, not caprylic acid. |
| popPK | Burnouf_2007 | irrelevant | 0 | 0 | The study evaluates caprylic acid's ability to inactivate viruses in antivenom manufacturing, not its pharmacokinetic properties. |
| popPK | Chapman_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of camicinal (GSK962040), not caprylic acid, which is only used as a probe (C13-octanoic acid) for gastric emptying. |
| popPK | Cheng_2017 | irrelevant | 0 | 0 | The paper describes an assay for icariin where caprylic acid is only used as a reagent in a purification method, not as the subject of a pharmacokinetic study. |
| popPK | Chew_2003 | irrelevant | 0 | 0 | This study measures gastric emptying using (14)C octanoic acid as a tracer, not as a pharmacokinetic study of caprylic acid disposition parameters. |
| popPK | Chou_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of LY315902 (a GLP-1 analog), not caprylic acid, which is only present as a structural acyl group. |
| popPK | Chudasama_2014 | irrelevant | 0 | 0 | Caprylic acid is used as an excipient/co-formulant in a nevirapine delivery system, not as the subject drug for PK analysis. |
| popPK | Córdova-Espíritu_2026 | irrelevant | 0 | 0 | The paper focuses on the formulation and in vitro antiproliferative activity of Annona muricata acetogenins encapsulated in SNEDDSs, where caprylic acid is merely a component of the vehicle (medium-chain triglycerides) and not the subject drug for PK analysis. |
| popPK | Dobbins_1976 | irrelevant | 0 | 0 | The study measures colonic oxalate absorption rates in the presence of various fatty acids, including octanoic acid, but does not report pharmacokinetic parameters (CL, V, ka) for caprylic acid itself. |
| popPK | Doi_2012 | irrelevant | 0 | 0 | The study investigates levodopa pharmacokinetics and uses (13)C-octanoic acid (a radiotracer) only for gastric emptying measurement, not as the subject drug for PK parameter extraction. |
| popPK | Dutton_2020 | irrelevant | 0 | 0 | The study focuses on salbutamol, not caprylic acid, and is an in-vitro mechanistic study. |
| popPK | Fossler_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dutasteride, and caprylic acid is only mentioned as an excipient (component of MDC8) in the formulation, not as the subject drug. |
| popPK | Fujii_2020 | irrelevant | 0 | 0 | The study investigates perfluorinated carboxylic acids (PFCAs), not caprylic acid, and focuses on lactational transfer ratios rather than standard PK parameters. |
| popPK | Gaekens_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of nalmefene prodrugs in dogs and minipigs, with no data reported for caprylic acid. |
| popPK | Goecke_1992 | irrelevant | 0 | 0 | The study investigates perfluoro-n-octanoic acid (PFOA) and perfluoro-n-decanoic acid (PFDA) in rats, not caprylic acid (octanoic acid). |
| popPK | Gourcerol_2013 | irrelevant | 0 | 0 | The study uses 13C-octanoic acid (caprylic acid) only as a diagnostic tracer for gastric emptying, not to model its pharmacokinetic parameters. |
| popPK | Goussen_2017 | irrelevant | 0 | 0 | The paper investigates the safety of an IVIG manufacturing process where caprylic acid is used only as a fractionation reagent, not as a subject drug for pharmacokinetic study. |
| popPK | Grieve_1993 | irrelevant | 0 | 0 | The paper studies cyclosporin A nephrotoxicity in rats and does not report pharmacokinetic parameters for caprylic acid. |
| popPK | Groves_1999 | irrelevant | 0 | 0 | The study focuses on the renal transport of ochratoxin A in rabbit cells, not the pharmacokinetics of caprylic acid. |
| PGx | Guo_2025 | not_relevant | 0 | 0 | The paper discusses caprylic acid as a dietary intervention to potentially overcome resistance, but it does not report pharmacokinetic or pharmacodynamic parameters or any gene-variant interaction effects for caprylic acid. |
| popPK | Haj-Yehia_1990 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of fatty acid amides (valpromide analogues), and caprylic acid is not the subject drug but potentially a minor metabolite of octanamide, for which no quantitative parameters are provided. |
| popPK | Hellström_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of camicinal, not caprylic acid; caprylic acid (octanoic acid) is used only as a tracer in the gastric emptying breath test. |
| popPK | Ishiwata_1996 | irrelevant | 0 | 0 | The study investigates [1-11C]hexanoate, not caprylic acid (octanoate), and while octanoate is mentioned as a competition substrate, no quantitative pharmacokinetic parameters for caprylic acid itself are reported. |
| popPK | Ishizuka_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of laninamivir octanoate and its active metabolite laninamivir, not caprylic acid. |
| PGx | Karahalil_2022 | not_relevant | 1 | 2 | The paper studies caprylic acid as a metabolite biomarker of olanzapine therapy, not as the drug being administered for PK/PD analysis. |
| popPK | Kim_1992 | irrelevant | 2 | 0 | The study reports neurochemical effects and transport clearance of metabolites (HVA, 5-HIAA) rather than systemic pharmacokinetic parameters (CL, V, ka) for caprylic acid itself. |
| popPK | Kim_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 2,4,5-trichlorophenoxyacetic acid, not caprylic acid. |
| popPK | Kouno_2016 | irrelevant | 0 | 0 | The study focuses on the stabilization of human serum albumin using N-acetyl-L-methionine and does not report pharmacokinetic parameters for caprylic acid (sodium octanoate is mentioned only as a context for stabilizers). |
| popPK | Lemarié_2015 | irrelevant | 0 | 0 | The study investigates the physiological effects of dietary caprylic acid on ghrelin acylation and tissue fatty acid composition in rats, but does not report pharmacokinetic parameters (CL, V, ka) for the drug itself. |
| PGx | Li_2019 | not_relevant | 0 | 0 | The paper discusses caprylic acid as a component of a Chinese medicine formula affecting tumor growth mechanisms, but does not report a pharmacogenomic effect (gene variant) on the PK or PD of caprylic acid itself. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The paper is a proteomics study focusing on enzyme expression and prodrug activation mechanisms for anti-COVID-19 drugs, not a pharmacokinetic study of caprylic acid. |
| popPK | Lin_2021 | irrelevant | 2 | 0 | The paper is a review of the ketogenic effects (ketone body concentrations) of MCTs rather than a pharmacokinetic study reporting disposition parameters (CL, V, ka) for caprylic acid. |
| popPK | Liu_1993 | relevant | 5 | 0 | The study investigates octanoic acid (synonymous with caprylic acid) in rats, which is a relevant PK study, but the provided evidence contains only qualitative descriptions and no numeric parameter values. |
| popPK | Liu_1994 | irrelevant | 0 | 0 | The study focuses on octanoic acid (caprylic acid) pharmacodynamics and neurotoxicity in rats, but the abstract does not report quantitative pharmacokinetic parameters (CL, V, t1/2) or compartmental models for the drug itself, only qualitative statements about PK/PD dissociation. |
| popPK | Liu_2018 | irrelevant | 0 | 0 | The paper studies the clearance of perfluorochemicals (PFOA/PFOS) via dialysis membranes and does not report pharmacokinetic parameters for caprylic acid. |
| popPK | Maule_2002 | irrelevant | 0 | 0 | The study uses 13C-octanoic acid (caprylic acid) only as a diagnostic probe for gastric emptying, not to determine pharmacokinetic parameters of the drug itself. |
| popPK | Milojevic_2014 | irrelevant | 0 | 0 | The paper investigates in vitro albumin binding to amyloid-beta and does not report pharmacokinetic parameters for caprylic acid (octanoic acid is mentioned only as a stabilizer). |
| popPK | Muller_1993 | irrelevant | 0 | 0 | The paper studies the enantiomers of tiaprofenic acid, not caprylic acid. |
| popPK | Naesens_2007 | irrelevant | 0 | 0 | The study investigates mycophenolic acid pharmacokinetics in humans, and octanoate (caprylic acid) is used only as a radiolabel tracer for gastric emptying, not as the subject drug for PK modeling. |
| popPK | Nahab_2011 | irrelevant | 2 | 0 | The study investigates 1-octanol (a longer-chain alcohol), not caprylic acid (octanoic acid), which is identified in the text as the metabolic product of 1-octanol, making the subject drug incorrect for this specific target. |
| popPK | Omari_2004 | irrelevant | 1 | 0 | The study uses caprylic acid (as 13C-sodium octanoate) solely as a tracer for gastric emptying, not to model its population pharmacokinetic parameters. |
| popPK | Omari_2020 | irrelevant | 0 | 0 | The study investigates gastrointestinal motility and allergy diagnostics in infants, not the pharmacokinetic parameters of caprylic acid. |
| popPK | Panozzo_2015 | irrelevant | 0 | 0 | The study evaluates the delivery system for laninamivir (laninamivir octanoate) in ferrets, not the pharmacokinetics of caprylic acid as the subject drug. |
| popPK | Parkkinen_2006 | irrelevant | 0 | 0 | The study describes caprylic acid's use as a processing agent for virus inactivation in IgG manufacturing, not as a subject of pharmacokinetic analysis. |
| popPK | Penn_2024 | irrelevant | 0 | 0 | The study focuses on the hemodynamic and resuscitation effects of caprylic acid-saturated albumin in a trauma model, not on the pharmacokinetic disposition (CL, V, etc.) of caprylic acid itself. |
| popPK | Pochapsky_1990 | irrelevant | 0 | 0 | The study focuses on trifluorohexadecanoic acids and palmitic acid, with [11C]octanoic acid (caprylic acid) mentioned only as a comparator in a tissue distribution study without reporting quantitative PK parameters. |
| popPK | Raillon_2025 | irrelevant | 0 | 0 | The paper is an in-vitro study focusing on the clearance of uremic toxins (indoxyl sulfate and p-cresyl sulfate) in the presence of caprylic acid (octanoate) as a binding competitor, not a pharmacokinetic study of caprylic acid itself. |
| popPK | Sabi_2026 | irrelevant | 0 | 0 | The paper is an in-vitro study on the anticancer effects of zinc oxide nanoparticles on lung cancer cells and does not report any pharmacokinetic parameters for caprylic acid. |
| popPK | Sanaka_2005 | irrelevant | 2 | 0 | The study uses [13C]-octanoic acid (caprylic acid) as a tracer for gastric emptying breath tests, not as a drug for pharmacokinetic characterization of its systemic disposition (CL, V, etc.). |
| popPK | Serkland_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of ocrelizumab, not caprylic acid. |
| popPK | Stange_1983 | irrelevant | 0 | 0 | The study investigates cholesterol synthesis and LDL uptake in rat intestinal epithelium using [14C]-octanoate as a tracer, not the pharmacokinetics of caprylic acid as a drug. |
| popPK | Stucki_2008 | irrelevant | 0 | 0 | The paper describes prion and virus safety validation of an IVIG product and does not contain pharmacokinetic data for caprylic acid (octanoic acid is only mentioned as a manufacturing step). |
| popPK | Tanner_1979 | irrelevant | 0 | 0 | The study investigates phenol red and PAH transport in Necturus kidneys, with no pharmacokinetic data for caprylic acid. |
| popPK | Teichert_2005 | irrelevant | 0 | 0 | The study investigates alpha-lipoic acid, not caprylic acid. |
| popPK | Tramarin_2019 | irrelevant | 0 | 0 | The study investigates the binding capacity of human serum albumin (HSA) to specific sites using CD spectroscopy and discusses octanoate (related to caprylic acid) only as a stabilizer in pharmaceutical-grade HSA, without reporting any pharmacokinetic parameters (CL, V, ka, etc.) for caprylic acid. |
| popPK | Tsaconas_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amineptine, not caprylic acid (which is mentioned only as an internal standard). |
| popPK | Vasović_2026 | irrelevant | 0 | 0 | The paper is a review of oral peptide delivery technologies and does not contain any pharmacokinetic data or studies on caprylic acid. |
| popPK | Wan_2019 | irrelevant | 0 | 0 | The paper focuses on the use of caprylic acid/sodium caprylate for host cell protein precipitation in antibody purification, not its pharmacokinetics. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of acacetin, with caprylic acid mentioned only as an excipient (caprylic acid decanoate monoditriglyceride) in the formulation. |
| popPK | Ward_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of propofol, not caprylic acid (octanoate is only a byproduct/metabolite of the solvent, not the subject drug). |
| popPK | Yamamura_1998 | irrelevant | 0 | 0 | The paper evaluates [1-11C]octanoate as a radiopharmaceutical for liver function imaging and does not report population pharmacokinetic parameters (CL, V, ka, etc.) for caprylic acid. |
| popPK | Yamatani_1992 | irrelevant | 0 | 0 | The study investigates glucoregulation during exercise in dogs using octanoate (caprylic acid) as a substrate/experimental agent, but does not report pharmacokinetic parameters (CL, V, etc.) for the drug itself. |
| popPK | Yang_2021 | irrelevant | 0 | 0 | The study focuses on the preparation and antioxidant activity of astaxanthin esters, not the pharmacokinetics of caprylic acid. |
| popPK | van_2013 | irrelevant | 0 | 0 | The study uses caprylic acid (as 13C-octanoate) as a substrate for a gastric emptying/breath test, not for the determination of population pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Šolínová_2026 | irrelevant | 0 | 0 | The study investigates acid-base properties of peptides using capillary electrophoresis, not the pharmacokinetics of caprylic acid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcaprylic_acid%5D&amp;body=Drug%3A%20caprylic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_caprylic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 01:37 UTC</sub>
