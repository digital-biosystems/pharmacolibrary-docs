<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Methionine&quot;}]"></div>

# D-Methionine

- **generic name:** D-Methionine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02893](https://go.drugbank.com/drugs/DB02893) · **PubChem:** [CID 84815](https://pubchem.ncbi.nlm.nih.gov/compound/84815)
- **molar mass:** 149.211 g/mol (C5H11NO2S) — DrugBank

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Wu_2014_spike_activity](drugs/drug_d_methionine/pd_Wu_2014_spike_activity.md) | spike activity ← D-methionine · direct sigmoid Emax (Hill) effect | — | Wu C et al., Antioxidants L-carnitine and D-methioni…, Journal of neural transmiss… (2014) | [10.1007/s00702-014-1170-x](https://doi.org/10.1007/s00702-014-1170-x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 17:04 | 11:17 | 0/0/0 | 1/0/0 | 0/0/0 | 408,765/23,231 | einfracz / qwen3.8-27b | 4 | 2/2 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 981 matched, 150 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aalto_2022 | irrelevant | 0 | 0 | The paper discusses M1-linked ubiquitination in Drosophila and mammalian cells, not the pharmacokinetics of the drug d-methionine. |
| popPK | Abdelaal_2024 | irrelevant | 0 | 0 | The paper is a review of postmortem redistribution mechanisms and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for d-methionine. |
| popPK | Agarwal_2026 | irrelevant | 0 | 0 | The paper investigates NEK1 kinase variants in ALS and contains no pharmacokinetic data for d_methionine. |
| popPK | Agarwal_2026_2 | irrelevant | 0 | 0 | The paper investigates NEK1 kinase variants in ALS and contains no pharmacokinetic data for d_methionine. |
| popPK | Ain_1988 | irrelevant | 0 | 0 | The study investigates the effect of estrogen on thyroxine-binding globulin synthesis in Hep G2 cells, using [35S]methionine only as a radiolabeled tracer for protein synthesis, not as the subject drug for pharmacokinetic analysis. |
| popPK | Allen_2011 | irrelevant | 0 | 0 | The paper is a microbiology study on Streptococcus iniae virulence and does not report pharmacokinetic parameters for d-methionine. |
| popPK | Alsharedi_2018 | irrelevant | 0 | 0 | The paper is a review of osimertinib for lung cancer and does not report pharmacokinetic parameters for d_methionine. |
| popPK | Ampomah_2022 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study on efferocytosis and epigenetics, not a pharmacokinetic study of d-methionine. |
| popPK | Andrade_2008 | irrelevant | 0 | 0 | The study analyzes the arginine-creatine pathway and homocysteine levels in renal transplant patients, but does not report pharmacokinetic parameters (CL, V, etc.) for d-methionine. |
| popPK | Balaguer-Lluna_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of inavolisib and ipatasertib, not d_methionine. |
| popPK | Baroutis_2026 | irrelevant | 0 | 0 | The paper studies the photophysical properties of verteporfin in cell lines and does not involve d_methionine or any pharmacokinetic parameters. |
| popPK | Batra_2021 | irrelevant | 0 | 0 | The paper is a review of adenosine and its congeners, with no mention of d_methionine or its pharmacokinetic parameters. |
| popPK | Bauters_2016 | irrelevant | 0 | 0 | The study investigates ADAMTS5 deficiency in NASH models using a methionine/choline-deficient diet, but does not report pharmacokinetic parameters for d-methionine. |
| popPK | Bellomo_2002 | irrelevant | 0 | 0 | The study focuses on general amino acid clearance and nitrogen balance during hemodiafiltration, reporting only a percentage loss for methionine (3.0%) rather than specific pharmacokinetic parameters (CL, V, ka) for d-methionine. |
| popPK | Berney_2015 | irrelevant | 0 | 0 | The paper is a mechanistic microbiology study on Mycobacterium tuberculosis and does not report pharmacokinetic parameters for d-methionine. |
| popPK | Bolland_2019 | irrelevant | 0 | 0 | The paper investigates the palmitoylation of the dopamine transporter (DAT) and its effect on dopamine reuptake, not the pharmacokinetics of d_methionine. |
| popPK | Brookes_1992 | irrelevant | 0 | 0 | The study focuses on glutamine metabolism in astrocytes and uses methionine sulfoximine as an inhibitor, not d_methionine as the subject drug. |
| popPK | Buhl_2026 | irrelevant | 0 | 0 | The paper focuses on cell surface proteomics and CAR T cell therapy for rhabdoid tumors, containing no pharmacokinetic data for d_methionine. |
| popPK | Cheeke_1985 | irrelevant | 0 | 0 | The study investigates the protective effects of dietary supplements on tansy ragwort toxicosis in cattle and does not report pharmacokinetic parameters for d-methionine. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper focuses on the mechanism of action of MYST acetyltransferase inhibitors in cell lines and does not involve d_methionine pharmacokinetics. |
| popPK | Cheng_2005 | irrelevant | 0 | 0 | The study focuses on the mechanism of cisplatin ototoxicity and the protective effect of D-methionine on ATPase activities and auditory brainstem responses, not on the pharmacokinetic parameters (CL, V, etc.) of D-methionine. |
| popPK | Cheng_2006 | irrelevant | 0 | 0 | The study investigates the mechanism of D-methionine's protective effect on cisplatin-induced vestibulotoxicity (ATPase/oxidative stress) in guinea pigs, not its pharmacokinetic parameters. |
| popPK | Cichocki_2017 | irrelevant | 0 | 0 | The study focuses on the toxicokinetics of tetrachloroethylene (PERC) in mice, and methionine is only mentioned as a component of a dietary restriction model, not as the subject drug for PK analysis. |
| popPK | Clarke_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pravastatin in mice, using a methionine-deficient diet only as a disease model, not as the subject drug. |
| popPK | Clarke_2019 | irrelevant | 0 | 0 | The study investigates the toxicokinetics of Microcystin-LR (MCLR), not d-methionine; methionine is only mentioned as part of a dietary restriction model (MCD diet). |
| popPK | Clauss_2023 | irrelevant | 0 | 0 | The paper investigates protein stabilization using methionine-based polymers and does not report pharmacokinetic parameters for d-methionine. |
| popPK | Cunningham_1999 | irrelevant | 0 | 0 | The study measures the turnover of Interphotoreceptor retinoid-binding protein (IRBP) in Xenopus using radiolabeled methionine as a tracer, not the pharmacokinetics of d-methionine itself. |
| popPK | Dahlgren_2000 | irrelevant | 0 | 0 | The paper investigates the receptor binding and functional activity of a D-methionine-containing peptide (WKYMVm) in neutrophils, not the pharmacokinetics of D-methionine itself. |
| popPK | Dorokhov_2015 | irrelevant | 0 | 0 | The paper discusses methanol and formaldehyde metabolism, not d_methionine pharmacokinetics. |
| popPK | Dorr_1993 | irrelevant | 0 | 0 | The paper is a review of GM-CSF pharmacokinetics and toxicity, not a study of d_methionine. |
| popPK | Décombaz_1979 | irrelevant | 0 | 0 | The study analyzes biochemical changes (amino acid levels and renal clearance) after exercise, not the pharmacokinetic disposition parameters (CL, V, ka) of d-methionine as a drug. |
| popPK | Esposito_1983 | irrelevant | 0 | 0 | The study investigates bacterial clearance in mice using 35S-methionine as a radiolabel for bacteria, not the pharmacokinetics of d-methionine as a drug. |
| popPK | Everson_2012 | irrelevant | 0 | 0 | The study focuses on quantitative liver function tests (QLFTs) for predicting clinical outcomes in hepatitis C, and while it mentions a methionine breath test, it does not report pharmacokinetic parameters (CL, V, etc.) for d-methionine as the subject drug. |
| popPK | Farhat_2020 | irrelevant | 0 | 0 | The study is a toxicity assessment in Japanese quail using seleno-L-methionine (not d-methionine) and does not report pharmacokinetic parameters. |
| popPK | Farrell_2019 | irrelevant | 0 | 0 | The study focuses on MetAP2 inhibitors and their pharmacodynamics, not the pharmacokinetics of d-methionine. |
| popPK | Feld_2011 | irrelevant | 0 | 0 | The study investigates S-adenosyl methionine (SAMe) and its effect on HCV viral kinetics, not the pharmacokinetics of d-methionine. |
| popPK | Ferenci_2004 | irrelevant | 0 | 0 | The paper discusses the treatment of chronic viral hepatitis with antiviral drugs (lamivudine, adefovir) and does not contain any pharmacokinetic data for d-methionine. |
| popPK | Fondevila_2024 | irrelevant | 0 | 0 | The study focuses on the role of the transcription factor p63 in steatohepatitis in mice, using methionine only as a dietary component, and does not report pharmacokinetic parameters for d-methionine. |
| popPK | Forrest_1982 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of paracetamol, not d_methionine, which is only mentioned as a therapeutic agent for overdose. |
| popPK | Francioso_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of S-adenosyl-L-methionine (SAM), not d-methionine. |
| popPK | Friedman_1988 | irrelevant | 0 | 0 | The study is a nutritional growth assay in mice evaluating the potency of methionine derivatives, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Gajić_2026 | irrelevant | 0 | 0 | The study investigates the effects of diazepam on human umbilical arteries in an in vitro model and does not report pharmacokinetic parameters for d_methionine. |
| popPK | Galletti_1991 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of CDPcholine, not d_methionine, which is only mentioned as a downstream metabolite of the choline moiety. |
| popPK | García_2011 | irrelevant | 0 | 0 | The study focuses on the protective effect of selenomethionine against cisplatin nephrotoxicity and does not report pharmacokinetic parameters for d-methionine. |
| popPK | Garg_2006 | irrelevant | 0 | 0 | The paper is a mechanistic study on monocyte redox metabolism and mycobacterial killing, not a pharmacokinetic study of d_methionine. |
| popPK | Gay_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the enzyme methionine gamma-lyase (MGL) and its effect on methionine depletion, rather than the pharmacokinetic parameters (CL, V, etc.) of d-methionine itself. |
| popPK | Giulidori_1984 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for S-adenosyl-L-methionine (AdoMet), not d-methionine. |
| popPK | Goldberg_2008 | irrelevant | 0 | 0 | The study focuses on lipoprotein clearance in diabetic mice and uses methionine only as a radiolabeled tracer for protein synthesis, not as the subject drug for PK analysis. |
| popPK | Gouni_1993 | irrelevant | 0 | 0 | The study focuses on lipoprotein lipase activity and triglyceride metabolism in rats, using methionine only as a radiolabeled tracer for protein synthesis, not as a subject drug for PK analysis. |
| popPK | Grieco_2026 | irrelevant | 0 | 0 | The paper is a review on cancer mechanisms (genome instability and RNA processing) and contains no pharmacokinetic data for d_methionine. |
| popPK | Hagenfeldt_1980 | irrelevant | 0 | 0 | The study investigates the effect of leucine infusion on amino acid concentrations, with methionine serving only as a secondary observation/comparator rather than the subject of a pharmacokinetic model. |
| popPK | Hanigan_2009 | irrelevant | 0 | 0 | The study focuses on protein turnover and amino acid flux in lactating goats, not the pharmacokinetic disposition parameters (CL, V, t1/2) of d-methionine. |
| popPK | Hashimoto_2007 | irrelevant | 0 | 0 | The paper is a review of homocysteine metabolism and does not report quantitative pharmacokinetic parameters for d-methionine. |
| popPK | He_2013 | irrelevant | 0 | 0 | The paper is a mechanistic study on NASH pathogenesis in mice and does not report pharmacokinetic parameters for d-methionine. |
| popPK | Heide_2025 | irrelevant | 0 | 0 | The paper investigates NNMT inhibition in cancer models and does not report pharmacokinetic parameters for d_methionine. |
| popPK | Hepowit_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study on longevity and proteostasis in yeast using myriocin, with no pharmacokinetic data for d_methionine. |
| popPK | Heston_2010 | irrelevant | 0 | 0 | The paper is a review of molecular imaging in thyroid cancer and mentions [11C]methionine only as a diagnostic tracer, providing no pharmacokinetic parameters for d_methionine. |
| popPK | Holmes_1979 | irrelevant | 0 | 0 | The study uses [75Se]-methionine as a radiolabel for Trypanosoma brucei to track parasite clearance, not to measure the pharmacokinetics of d-methionine itself. |
| popPK | Imbard_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of betaine, not d-methionine, and only reports changes in methionine concentrations as a biomarker without providing PK parameters for d-methionine. |
| popPK | Jamshasb_2026 | irrelevant | 0 | 0 | The study models nutrient requirements (digestible methionine intake) for broiler breeder hens, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug d_methionine. |
| popPK | Janus_2025 | irrelevant | 0 | 0 | The study investigates the peptide NX210c, not d_methionine. |
| popPK | Jones_1983 | irrelevant | 0 | 0 | The study is a clinical trial assessing growth and metabolic outcomes in children with renal failure, not a pharmacokinetic study of d-methionine. |
| popPK | Kohl_2019 | irrelevant | 0 | 0 | The paper is a review of cysteine catabolism and sulfur homeostasis, not a pharmacokinetic study of d-methionine, and contains no quantitative PK parameters. |
| popPK | Komorniak_2019 | irrelevant | 0 | 0 | The paper is a review of nutritional deficiencies and homocysteine levels, mentioning methionine clearance only in the context of genetic mutations, without reporting any quantitative PK parameters for d-methionine. |
| popPK | Kong_2019 | irrelevant | 0 | 0 | The paper is a clinical trial protocol for radiotherapy in glioblastoma where methionine is only mentioned as a PET imaging tracer (MET/FET PET), not as a subject drug for pharmacokinetic analysis. |
| popPK | Kumar_2016 | irrelevant | 0 | 0 | The paper is a review of therapeutic approaches for homocystinuria and does not report quantitative pharmacokinetic parameters for d-methionine. |
| popPK | Kumar_2025 | irrelevant | 0 | 0 | The study focuses on gut sulfide metabolism and behavior in mice, using methionine as a dietary variable rather than measuring its pharmacokinetic parameters. |
| popPK | Kumar_2025_2 | irrelevant | 0 | 0 | The study focuses on gut sulfide metabolism and behavior in mice with SQOR deficiency, using methionine as a dietary variable rather than reporting pharmacokinetic parameters for d-methionine. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The paper describes a machine learning framework for molecular representation and does not contain any pharmacokinetic data for d_methionine. |
| popPK | Kumar_2026_2 | irrelevant | 0 | 0 | The paper focuses on tau protein proteomics in neurodegenerative diseases and does not study the pharmacokinetics of d_methionine. |
| popPK | Lagache_2026 | irrelevant | 0 | 0 | The paper focuses on spatial proteomics and breast cancer therapy guidance, with no mention of d_methionine or its pharmacokinetics. |
| popPK | Laho_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of adefovir, not d_methionine, which is only used as a dietary component to induce disease. |
| popPK | Laue_2026 | irrelevant | 0 | 0 | The paper describes an image analysis workflow for hepatic zonation in mice and does not report pharmacokinetic parameters for d_methionine. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The study focuses on CYP activity in NASH mice using caffeine, losartan, and omeprazole as probes, with no mention of d_methionine. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug SKLB023, not d_methionine (which is only mentioned as a dietary component in the NASH model). |
| popPK | Lim_2018 | irrelevant | 0 | 0 | The paper is a review of EGFR TKI resistance mechanisms in lung cancer and does not report pharmacokinetic parameters for d_methionine. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | The paper focuses on the characterization of a glycoengineered monoclonal antibody (rituximab) and does not report pharmacokinetic parameters for d_methionine. |
| popPK | Liu_2019 | irrelevant | 0 | 0 | The paper investigates the role of mTORC1 in NASH using a methionine-deficient diet, but does not report pharmacokinetic parameters for d-methionine. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper describes the discovery of a TRPV1 pentapeptide inhibitor and its anti-allergic efficacy, containing no pharmacokinetic data for d_methionine. |
| popPK | Liu_2026_2 | irrelevant | 0 | 0 | The paper is a plant metabolomics and transcriptomics study of *Isatis indigotica* and does not report pharmacokinetic parameters for d_methionine. |
| popPK | Lo_2013 | irrelevant | 0 | 0 | The study is a pharmacodynamic/toxicology investigation of d-methionine's effect on noise-induced hearing loss in guinea pigs and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Lombardi_2015 | irrelevant | 0 | 0 | The study focuses on temozolomide toxicity and genetic factors, with no pharmacokinetic data for d_methionine. |
| popPK | Macaskill_1981 | irrelevant | 0 | 0 | The study uses [75Se]-methionine as a radiolabel for trypanosomes to measure parasite clearance, not to determine the pharmacokinetic parameters of d-methionine itself. |
| popPK | Martínez-Uña_2015 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of S-adenosylmethionine (SAMe) on VLDL metabolism, not the pharmacokinetics of d-methionine. |
| popPK | Moravcová_2025 | irrelevant | 0 | 0 | The paper is a review of Vitamin B12 and does not report quantitative pharmacokinetic parameters for d_methionine. |
| popPK | Morgen_2016 | irrelevant | 0 | 0 | The paper studies spiroepoxytriazoles as MetAP2 inhibitors, not the pharmacokinetics of d-methionine. |
| popPK | Murray_1992 | irrelevant | 0 | 0 | The study investigates bacterial adherence to salivary glycoproteins using [35S]methionine as a radiolabel, not the pharmacokinetics of d-methionine. |
| popPK | Ndzeidze_2022 | irrelevant | 0 | 0 | The paper is a microbiology/immunology study on Mycobacterium infection of macrophages and does not report pharmacokinetic parameters for d-methionine. |
| popPK | Olivieri_2026 | irrelevant | 0 | 0 | The paper is a clinical guideline for remethylation disorders and does not report pharmacokinetic parameters for d-methionine. |
| popPK | Ostrakhovitch_2019 | irrelevant | 0 | 0 | The paper is a review on homocysteine and aging, containing no pharmacokinetic data or quantitative disposition parameters for d_methionine. |
| popPK | Ozawa_1994 | irrelevant | 0 | 0 | The paper is a review of hepatic function evaluation methods and does not report quantitative pharmacokinetic parameters for d-methionine. |
| popPK | Papatsoris_2025 | irrelevant | 0 | 0 | The paper is a review of urinary stone management and mentions L-methionine only as a therapeutic agent for pH lowering, without reporting any pharmacokinetic parameters for d-methionine. |
| popPK | Pearson_2026 | irrelevant | 0 | 0 | The study focuses on the metabolomic and lipidomic effects of retatrutide, not the pharmacokinetics of d_methionine. |
| popPK | Piras-Douce_2021 | irrelevant | 0 | 0 | The paper describes a yellow fever vaccine candidate and its immunogenicity in animal models, with no pharmacokinetic data for d-methionine. |
| popPK | Pozo_2026 | irrelevant | 0 | 0 | The paper focuses on glycine's role in hepatocyte maturation and xenobiotic metabolism, with no mention of d_methionine pharmacokinetics. |
| popPK | Qi_2026 | irrelevant | 0 | 0 | The paper studies the pharmacology of triciribine (TCN) in ALL, not the pharmacokinetics of d_methionine. |
| popPK | Reis_2026 | irrelevant | 0 | 0 | The paper describes in vitro antiviral activity of eugenol-derived compounds against arboviruses and contains no pharmacokinetic data for d_methionine. |
| popPK | Rousse_2026 | irrelevant | 0 | 0 | The study focuses on epigenetic effects of genistein on phenotypic traits in quails and does not involve d_methionine or pharmacokinetic modeling. |
| popPK | Sala_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of deoxydidehydronucleosides (ddhN) in rats, not d_methionine. |
| popPK | Sandstead_1995 | irrelevant | 0 | 0 | The paper discusses trace element toxicity (zinc/copper) and mentions methionine only in the context of decreased enkephalin levels, not as a subject of pharmacokinetic analysis. |
| popPK | Sarin_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Gd-DTPA and bradykinin B2 receptor agonists (methionine-lysine-bradykinin, labradimil), not the drug d_methionine. |
| popPK | Satta_2006 | irrelevant | 0 | 0 | The paper is a review of hyperhomocysteinemia in chronic renal failure and does not report quantitative pharmacokinetic parameters for d-methionine. |
| popPK | Scandore_2026 | irrelevant | 0 | 0 | The paper focuses on tumor-associated proximity antigens and membrane protein spatial organization, containing no pharmacokinetic data for d_methionine. |
| popPK | Scotto_2006 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of lamivudine in hepatitis B patients and does not report pharmacokinetic parameters for d_methionine. |
| popPK | Shaaban_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of recombinant human interferon alpha 2b, not d_methionine. |
| popPK | Shen_2020 | irrelevant | 0 | 0 | The paper is a review of the homocysteine-methionine cycle's role in disease signaling and does not report pharmacokinetic parameters for d-methionine. |
| popPK | Shibahara_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and imaging properties of the hypoxia tracer FRP-170, using [11C]methionine only as a comparative imaging agent without reporting quantitative PK parameters for d-methionine. |
| popPK | Sikora_2020 | irrelevant | 0 | 0 | The paper is a vaccine study in mice focusing on immune response to a bacterial lipoprotein, not a pharmacokinetic study of d-methionine. |
| popPK | Simon_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a fusion toxin (Ec1-ETA'') in mice, not d-methionine. |
| popPK | Simón_2021 | irrelevant | 0 | 0 | The study focuses on magnesium homeostasis and NASH pathophysiology, using methionine only as a dietary component for model induction, and does not report pharmacokinetic parameters for d-methionine. |
| popPK | Stegmayr_2021 | irrelevant | 0 | 0 | The paper is a review of [18F]FET in neurooncology and does not report quantitative pharmacokinetic parameters for d_methionine. |
| popPK | Steketee_2018 | irrelevant | 0 | 0 | The paper investigates the mode of action of a drug in a parasite and mentions S-adenosyl-L-methionine metabolism, but does not report pharmacokinetic parameters for d-methionine. |
| popPK | Su_2026 | irrelevant | 0 | 0 | The paper focuses on the discovery of inhibitors for bacterial methionyl-tRNA synthetase and does not report pharmacokinetic parameters for d-methionine. |
| PGx | Suarez_2019 | not_relevant | 0 | 0 | The paper studies plant metabolism of D-methionine in Arabidopsis, not human pharmacogenomics or drug PK/PD. |
| popPK | Sándor_1983 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of methionine-enkephalin on cerebral blood flow in cats, not the pharmacokinetics of d-methionine. |
| popPK | Talukdar_2022 | irrelevant | 0 | 0 | The paper is a review on protein methyltransferase inhibitors and does not report pharmacokinetic parameters for d_methionine. |
| popPK | Tan_1996 | irrelevant | 2 | 0 | The study reports qualitative methionine depletion data (percentages and concentrations) resulting from methioninase administration, but does not provide quantitative pharmacokinetic parameters (CL, V, ka) or a compartmental model for d-methionine. |
| popPK | Tessari_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of L-methionine, not D-methionine, which is a different stereoisomer. |
| popPK | Tharmalingam_2026 | irrelevant | 0 | 0 | The paper studies a nitrofuran derivative (CLI-19-009) for H. pylori infection and does not involve d_methionine or its pharmacokinetics. |
| popPK | Troha_2026 | irrelevant | 0 | 0 | The study investigates the physiological role of dietary methionine in immune response and cytokine clearance in mice, not the pharmacokinetic parameters (CL, V, etc.) of d-methionine as a drug. |
| popPK | Verdin_1988 | irrelevant | 0 | 0 | The study investigates the clearance of reovirus particles labeled with radiolabeled methionine, not the pharmacokinetics of d-methionine as a drug. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The study investigates the mechanism of TSG-6 in liver damage using a methionine-deficient diet, not the pharmacokinetics of d-methionine. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper investigates the immunomodulatory role of Serglycin in gastric cancer and mentions methionine only in the context of a specific amino acid residue (LAG3 methionine 171) involved in protein modification, not as a pharmacokinetic subject. |
| popPK | Wei_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a methionine-conjugated fluorescent probe (Cy-Met) for tumor imaging, not the disposition of d-methionine itself. |
| popPK | Widiandani_2026 | irrelevant | 0 | 0 | The paper studies pinostrobin pentanoate in breast cancer cells and contains no data for d_methionine. |
| popPK | Winkler_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lipoproteins (HDL/VLDL) in rats, using methionine only as a radiolabel for protein synthesis, not as the subject drug. |
| popPK | Wu_2014 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of D-methionine's mechanism of action (GABA_A receptor modulation) and does not report pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Xing_2026 | irrelevant | 0 | 0 | The paper describes a supramolecular chemistry and microbiology study involving methionine sulfoxide redox cycles in bacteria, not a pharmacokinetic study of d-methionine. |
| popPK | Yang_2004 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the enzyme methioninase (rMETase), not for the drug d-methionine itself. |
| popPK | Yue_2011 | irrelevant | 0 | 0 | The paper is a study on gene therapy for viral myocarditis in mice and does not report pharmacokinetic parameters for d-methionine. |
| PGx | Zhang_2023 | not_relevant | 0 | 0 | The paper analyzes the metabolic phenotype of a fungus (Trichophyton rubrum) and does not report pharmacogenomic effects on the PK/PD of d_methionine in humans. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper describes a machine learning model for peptide toxicity prediction and contains no pharmacokinetic data for d_methionine. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper focuses on EGFR-TKI resistance mechanisms in lung cancer and does not involve d_methionine or its pharmacokinetics. |
| popPK | Zhao_2011 | irrelevant | 0 | 0 | The study uses L-[11C]methionine as a diagnostic imaging tracer to differentiate tumors from granulomas, not to characterize the pharmacokinetic disposition parameters (CL, V, etc.) of the drug d-methionine. |
| popPK | Zou_2005 | irrelevant | 0 | 0 | The paper is a review of homocysteine redox signaling and does not report pharmacokinetic parameters for d-methionine. |
| popPK | van_2003 | irrelevant | 0 | 0 | The paper is a review of homocysteine metabolism and does not report quantitative pharmacokinetic parameters for d-methionine. |
| popPK | van_2005 | irrelevant | 0 | 0 | The paper is a review discussing the pathophysiology of hyperhomocysteinemia and transmethylation in chronic kidney disease, without reporting quantitative pharmacokinetic parameters (CL, V, etc.) for d-methionine. |
| popPK | van_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for hydromethylthionine (HMT), not d_methionine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_methionine%5D&amp;body=Drug%3A%20d_methionine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_methionine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
